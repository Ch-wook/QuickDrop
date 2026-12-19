import { useCallback, useEffect, useRef, useState } from 'react';
import { MAX_TEXT_LENGTH, type PublicConfig, type RoomInfo, type Transfer } from '../shared/protocol';
import { PeerSession, type ConnectionStatus } from './peer';
import { Icon } from './icons';
import { formatBytes } from './TransferCard';
import { TransferHistory } from './TransferHistory';
import { connectionAccess } from '../shared/connection-url';
import { listHistoryRooms, PairHistory, renameHistoryRoom, watchHistory, type HistoryRoom } from './history';
import { HistoryRooms } from './HistoryRooms';
import { formatRemaining, normalizeJoinCode } from './ux-helpers';

const statuses: Record<ConnectionStatus, string> = { starting: '연결 준비 중', waiting: '연결 대기 중', connecting: '기기 연결 중', connected: '상대 기기 연결됨', recovering: '연결 자동 복구 중', disconnected: '연결 끊김', expired: '세션 만료', error: '연결 실패' };
const ENTER_SEND_KEY = 'quickdrop-enter-send';

function clipboardFiles(data: DataTransfer | null | undefined): File[] {
  if (!data) return [];
  const direct = Array.from(data.files || []);
  if (direct.length) return direct;
  const fromItems: File[] = [];
  for (const item of Array.from(data.items || [])) {
    if (item.kind === 'file') {
      const file = item.getAsFile();
      if (file) fromItems.push(file);
    }
  }
  return fromItems;
}

export function App() {
  const [config, setConfig] = useState<PublicConfig>();
  const [status, setStatus] = useState<ConnectionStatus>('starting');
  const [wakingServer, setWakingServer] = useState(false);
  const [room, setRoom] = useState<RoomInfo>();
  const [now, setNow] = useState(() => Date.now());
  const [qr, setQr] = useState('');
  const [code, setCode] = useState('');
  const [text, setText] = useState('');
  const [enterToSend, setEnterToSend] = useState(() => {
    try { return localStorage.getItem(ENTER_SEND_KEY) === '1'; } catch { return false; }
  });
  const [items, setItems] = useState<Transfer[]>([]);
  const [rooms, setRooms] = useState<HistoryRoom[]>([]);
  const [activePairId, setActivePairId] = useState<string>();
  const [selectedPairId, setSelectedPairId] = useState<string>();
  const [archivedItems, setArchivedItems] = useState<Transfer[]>([]);
  const [archiveLoading, setArchiveLoading] = useState(false);
  const [archiveRevision, setArchiveRevision] = useState(0);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [historyWarning, setHistoryWarning] = useState('');
  const [dragging, setDragging] = useState(false);
  const [help, setHelp] = useState(false);
  const session = useRef<PeerSession | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const textRef = useRef('');
  const generation = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const helpButton = useRef<HTMLButtonElement>(null);
  const dragDepth = useRef(0);
  const baseTitle = useRef(document.title);
  const unreadHidden = useRef(0);
  const seenItemIds = useRef<Set<string>>(new Set());
  const connected = status === 'connected';
  const joining = status === 'starting' || status === 'connecting';
  const browsingArchive = !!selectedPairId && selectedPairId !== activePairId;
  const canSend = connected && !browsingArchive;
  const visibleItems = browsingArchive ? archivedItems : items;
  const selectedRoom = rooms.find(value => value.id === (selectedPairId || activePairId));
  const joinUrl = room ? `${config?.publicUrl || location.origin}/join/${room.roomId}` : '';
  const phoneReady = connectionAccess(config?.publicUrl || location.origin) === 'ready';
  const terminal = ['error', 'expired', 'disconnected'].includes(status);
  const canNativeShare = phoneReady && typeof navigator.share === 'function';
  const remainingLabel = status === 'waiting' && room?.expiresAt ? formatRemaining(room.expiresAt, now) : '';

  const updateText = useCallback((value: string) => {
    textRef.current = value;
    setText(value);
  }, []);

  function start(settings: PublicConfig, target?: { roomId?: string; code?: string }) {
    const current = ++generation.current;
    session.current?.destroy();
    seenItemIds.current = new Set();
    setRoom(undefined); setQr(''); setItems([]); setActivePairId(undefined); setSelectedPairId(undefined); setError(''); setHistoryWarning(''); updateText('');
    const peer = new PeerSession(settings, {
      status: value => { if (generation.current === current) { setStatus(value); if (value === 'connected') setError(''); } },
      room: value => { if (generation.current === current) { setRoom(value); setNow(Date.now()); } },
      transfers: value => {
        if (generation.current !== current) return;
        const newlyReceived = value.filter(item => item.direction === 'received' && !seenItemIds.current.has(item.id)).length;
        seenItemIds.current = new Set(value.map(item => item.id));
        if (document.hidden && newlyReceived > 0) {
          unreadHidden.current += newlyReceived;
          document.title = `(${unreadHidden.current}) 새 자료 · ${baseTitle.current}`;
        }
        setItems(value);
      },
      error: value => { if (generation.current === current) setError(value); },
      historyWarning: value => { if (generation.current === current) setHistoryWarning(value); },
      pair: value => { if (generation.current === current) { setActivePairId(value); setSelectedPairId(undefined); } },
    });
    session.current = peer;
    void peer.start(target);
  }
  useEffect(() => {
    const abort = new AbortController();
    const wakeHint = setTimeout(() => { if (!abort.signal.aborted) setWakingServer(true); }, 4500);
    const timeout = setTimeout(() => {
      abort.abort(); setWakingServer(false); setStatus('error'); setError('서버 응답 시간이 초과되었습니다. 새 연결을 시작하세요.');
    }, 65000);
    fetch('/api/config', { cache: 'no-store', signal: abort.signal }).then(async response => {
      if (!response.ok) throw new Error('서버 설정을 불러올 수 없습니다.');
      const settings: PublicConfig = await response.json();
      if (abort.signal.aborted) return;
      clearTimeout(wakeHint); setWakingServer(false);
      setConfig(settings);
      const match = location.pathname.match(/^\/join\/([^/]+)$/);
      start(settings, match ? { roomId: match[1] } : undefined);
    }).catch(error => { if (!abort.signal.aborted) { clearTimeout(wakeHint); setWakingServer(false); setStatus('error'); setError(error.message); } }).finally(() => clearTimeout(timeout));
    const leave = (event: PageTransitionEvent) => { if (!event.persisted) session.current?.destroy(); };
    window.addEventListener('pagehide', leave);
    const resetTitle = () => {
      if (unreadHidden.current > 0) { unreadHidden.current = 0; document.title = baseTitle.current; }
    };
    const restore = () => { resetTitle(); session.current?.wake(); };
    const visible = () => { if (document.visibilityState === 'visible') restore(); };
    window.addEventListener('pageshow', restore);
    window.addEventListener('online', restore); window.addEventListener('focus', restore); document.addEventListener('visibilitychange', visible);
    return () => {
      clearTimeout(wakeHint); clearTimeout(timeout); abort.abort(); generation.current++; session.current?.destroy();
      document.title = baseTitle.current;
      window.removeEventListener('pagehide', leave); window.removeEventListener('pageshow', restore); window.removeEventListener('online', restore); window.removeEventListener('focus', restore); document.removeEventListener('visibilitychange', visible);
    };
  }, []);
  useEffect(() => {
    if (terminal) return;
    // Keep free-tier cloud instances awake while the user actively has QuickDrop open.
    const timer = setInterval(() => {
      if (!document.hidden) void fetch('/api/health', { cache: 'no-store' }).catch(() => undefined);
    }, 240000);
    return () => clearInterval(timer);
  }, [terminal]);
  useEffect(() => {
    if (status !== 'waiting' || !room?.expiresAt) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [status, room?.expiresAt]);
  useEffect(() => {
    if (!joinUrl || !phoneReady) { setQr(''); return; }
    let alive = true;
    import('qrcode').then(module => {
      if (!alive) return;
      return module.default.toDataURL(joinUrl, { width: 232, margin: 4, color: { dark: '#17243b', light: '#ffffff' }, errorCorrectionLevel: 'M' });
    }).then(value => { if (alive && value) setQr(value); }).catch(() => { if (alive) setError('QR 코드를 만들 수 없습니다. 연결 코드를 사용하세요.'); });
    return () => { alive = false; };
  }, [joinUrl, phoneReady]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 2600); return () => clearTimeout(timer); }, [notice]);
  useEffect(() => { if (help) dialog.current?.showModal(); else dialog.current?.close(); }, [help]);
  useEffect(() => {
    let alive = true;
    const refresh = () => { void listHistoryRooms().then(value => { if (alive) setRooms(value); }).catch(() => undefined); };
    refresh(); const unwatch = watchHistory(refresh);
    return () => { alive = false; unwatch(); };
  }, []);
  useEffect(() => {
    let alive = true; let loaded: Transfer[] = [];
    setArchivedItems([]);
    if (!browsingArchive || !selectedPairId) { setArchiveLoading(false); return; }
    setArchiveLoading(true);
    const history = new PairHistory(selectedPairId, setHistoryWarning);
    void history.load().then(value => {
      loaded = value;
      if (alive) { setArchivedItems(value); setArchiveLoading(false); }
      else value.forEach(item => { if (item.url) URL.revokeObjectURL(item.url); });
    });
    return () => { alive = false; loaded.forEach(item => { if (item.url) URL.revokeObjectURL(item.url); }); };
  }, [browsingArchive, selectedPairId, archiveRevision]);

  const files = useCallback((selected: File[]) => {
    if (!selected.length) return;
    if (!canSend) { setError(browsingArchive ? '현재 연결 대화방으로 돌아간 뒤 보내세요.' : '다른 기기를 먼저 연결하세요.'); return; }
    try { session.current?.transfers?.sendFiles(selected); } catch (error) { setError(error instanceof Error ? error.message : '파일을 보낼 수 없습니다.'); }
  }, [canSend, browsingArchive]);
  useEffect(() => {
    const onGlobalPaste = (event: ClipboardEvent) => {
      if (!canSend) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.isContentEditable)) return;
      const pastedFiles = clipboardFiles(event.clipboardData);
      if (pastedFiles.length) { event.preventDefault(); files(pastedFiles); return; }
      const pastedText = event.clipboardData?.getData('text/plain');
      if (pastedText) {
        event.preventDefault();
        const next = (textRef.current ? `${textRef.current}\n${pastedText}` : pastedText).slice(0, MAX_TEXT_LENGTH);
        updateText(next);
        textarea.current?.focus();
        setNotice('텍스트를 입력창에 붙여넣었어요.');
      }
    };
    window.addEventListener('paste', onGlobalPaste);
    return () => window.removeEventListener('paste', onGlobalPaste);
  }, [canSend, files, updateText]);

  async function renameRoom(id: string, name: string) {
    try { await renameHistoryRoom(id, name); setNotice('대화방 이름을 저장했습니다.'); }
    catch { setHistoryWarning('대화방 이름을 저장할 수 없습니다. 브라우저 저장 공간을 확인하세요.'); }
  }
  function selectRoom(id?: string) { setSelectedPairId(id); updateText(''); }
  function clearHistory() {
    if (!browsingArchive) { session.current?.clearHistory(); return; }
    if (!selectedPairId) return;
    new PairHistory(selectedPairId, setHistoryWarning).save([]);
    setArchivedItems([]); setArchiveRevision(value => value + 1);
  }
  function toggleEnterToSend(checked: boolean) {
    setEnterToSend(checked);
    try { localStorage.setItem(ENTER_SEND_KEY, checked ? '1' : '0'); } catch { /* ignore storage restrictions */ }
  }

  const copy = useCallback(async (value: string) => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
      else {
        const node = document.createElement('textarea'); node.value = value; node.style.position = 'fixed'; node.style.opacity = '0'; document.body.append(node); node.select();
        const success = document.execCommand('copy'); node.remove(); if (!success) throw new Error('copy');
      }
      setNotice('클립보드에 복사했습니다.');
    } catch { setError('복사 권한이 없습니다. 내용을 직접 선택해 복사하세요.'); }
  }, []);
  const shareLink = useCallback(async () => {
    if (!room || !joinUrl || typeof navigator.share !== 'function') return;
    try {
      await navigator.share({ title: 'QuickDrop 연결', text: `QuickDrop 연결 코드: ${room.code}`, url: joinUrl });
    } catch (cause) {
      if (!(cause instanceof DOMException && cause.name === 'AbortError')) void copy(joinUrl);
    }
  }, [room, joinUrl, copy]);
  const cancelTransfer = useCallback((id: string) => session.current?.transfers?.cancel(id), []);
  function sendText() {
    const payload = textRef.current;
    if (!payload.trim() || !canSend) return;
    updateText('');
    try {
      session.current?.transfers?.sendText(payload);
      textarea.current?.focus();
    } catch (error) {
      updateText(payload);
      setError(error instanceof Error ? error.message : '텍스트를 보낼 수 없습니다.');
    }
  }
  function newSession() { if (!config) { location.href = '/'; return; } history.replaceState(null, '', '/'); start(config); }
  return <div className="app-shell"
    onDragEnter={event => { if (event.dataTransfer.types.includes('Files')) { event.preventDefault(); dragDepth.current++; setDragging(true); } }}
    onDragOver={event => { if (event.dataTransfer.types.includes('Files')) event.preventDefault(); }}
    onDragLeave={event => { event.preventDefault(); if (--dragDepth.current <= 0) { dragDepth.current = 0; setDragging(false); } }}
    onDrop={event => { event.preventDefault(); dragDepth.current = 0; setDragging(false); const dropped = Array.from(event.dataTransfer.files); if (dropped.length) files(dropped); }}>
    <header className="header"><a className="brand" href="/" aria-label="QuickDrop 홈"><span className="brand-mark"><Icon name="bolt" size={23} /></span>QuickDrop<span className="beta">BETA</span></a><div className="header-right"><span className="private-label"><Icon name="lock" size={14} />나의 기기 사이, 안전하게</span><button ref={helpButton} className="help-button" onClick={() => setHelp(true)}>사용 방법 <span>↗</span></button></div></header>
    <main>
      <section className="intro"><div className="eyebrow"><span />설치도, 로그인도 필요 없이</div><h1>기기 사이, <span>가장 짧은 거리.</span></h1><p>텍스트부터 파일까지. 연결하고, 바로 보내세요.</p></section>
      <div className="workspace">
        <aside className="connection-card panel">
          <div className="panel-heading"><span className="step-number">01</span><h2>기기 연결</h2><span className={`status-pill ${connected ? 'online' : ''}`}><i />{connected ? '연결됨' : '2대 연결'}</span></div>
          {connected ? <div className="connected-visual"><div className="device-pair"><span><Icon name="monitor" size={32} /></span><div className="connection-dots">···<Icon name="check" size={18} />···</div><span><Icon name="phone" size={31} /></span></div><h3>보낼 준비가 되었어요</h3><p>어느 기기에서든 자유롭게<br />텍스트와 파일을 주고받으세요.</p><div className="secure-badge"><Icon name="shield" size={15} />암호화된 WebRTC 연결</div></div> : <>
            <div className="connect-instructions"><h3>{phoneReady ? '다른 기기와 연결하세요' : '휴대폰 연결 주소가 필요해요'}</h3><p>{phoneReady ? 'QR을 스캔하거나 다른 PC에 연결 코드를 입력하세요.' : '현재 주소는 휴대폰 QR 연결에 사용할 수 없어요.'}</p></div>
            <div className={`qr-frame ${terminal ? 'qr-inactive' : ''}`}>
              {qr && !terminal ? <a href={joinUrl} target="_blank" rel="noopener noreferrer" aria-label="연결 링크"><img src={qr} alt="다른 기기에서 스캔할 연결 QR 코드" width="208" height="208" /></a> : <div className="qr-placeholder"><Icon name={terminal ? 'refresh' : 'link'} size={35} /><span>{terminal ? '새 연결을 시작하세요' : wakingServer ? '서버를 깨우고 있어요. 잠시만 기다려 주세요...' : !phoneReady ? '두 기기에서 열리는 HTTPS 주소가 필요해요' : '연결 코드를 준비하고 있어요'}</span>{!phoneReady && !terminal && room && <a className="local-connect-link" href={joinUrl} target="_blank" rel="noopener noreferrer" aria-label="연결 링크">이 PC의 다른 창에서 연결 <Icon name="external" size={13} /></a>}</div>}
            </div>
            {!phoneReady && <div className="local-access-note" role="note"><strong>localhost는 현재 기기만 가리켜요.</strong><p>휴대폰 연결은 PC에서 <code>npm run dev:mobile</code>을 실행한 뒤 표시되는 HTTPS 주소에서 시작하세요.</p></div>}
            <div className="connection-code-label">또는 연결 코드를 입력하세요</div><button className="connection-code" data-testid="connection-code" disabled={!room || terminal} onClick={() => room && void copy(room.code)} aria-label="연결 코드 복사"><span>{room && !terminal ? `${room.code.slice(0, 3)} ${room.code.slice(3)}` : '——— ———'}</span><Icon name="copy" size={17} /></button>
            <div className="waiting-status" role="status"><i className={terminal ? 'error-dot' : ''} /><span>{wakingServer && status === 'starting' ? '서버 시작 대기 중' : statuses[status]}</span>{remainingLabel && <span className="waiting-countdown" aria-label="연결 코드 남은 시간"><Icon name="clock" size={11} />{remainingLabel}</span>}</div>
            {!!room && !terminal && <div className="link-actions"><button className="copy-link" onClick={() => void copy(joinUrl)}><Icon name="link" size={14} />{phoneReady ? '연결 링크 복사' : '이 PC의 연결 링크 복사'}</button>{canNativeShare && <button className="copy-link" onClick={() => void shareLink()}><Icon name="share" size={14} />공유</button>}</div>}
          </>}
          <div className="connection-bottom">
            {connected || terminal ? <button className="secondary-button full-width" onClick={newSession}><Icon name="refresh" size={16} />새 연결 시작</button> : <><div className="divider"><span>연결 코드가 있나요?</span></div><form className="code-form" onSubmit={event => { event.preventDefault(); if (config && code.length === 6 && !joining) { history.replaceState(null, '', '/'); start(config, { code }); } }}><label className="sr-only" htmlFor="join-code">6자리 연결 코드</label><input id="join-code" inputMode="numeric" autoComplete="off" placeholder="6자리 코드 입력" value={code} maxLength={12} onChange={event => setCode(normalizeJoinCode(event.target.value))} /><button className="join-button" aria-label="코드로 연결" disabled={code.length !== 6 || !config || joining}><Icon name="arrow" size={20} /></button></form></>}
          </div>
        </aside>

        <section className="transfer-panel panel" aria-label="자료 전송">
          <div className="panel-heading"><span className="step-number">02</span><h2>자료 보내기</h2><span className="session-label">기기별 기록</span>{visibleItems.length > 0 && <button className="clear-button" onClick={clearHistory}>기록 비우기</button>}</div>
          <div className="transfer-body"><HistoryRooms rooms={rooms} activeId={activePairId} selectedId={selectedPairId} connected={connected} select={selectRoom} rename={renameRoom} />
            <div className={`connection-banner ${connected ? 'is-connected' : ''}`} role="status"><span className="banner-icon"><Icon name={connected ? 'check' : 'link'} size={17} /></span><span>{connected ? '두 기기가 연결되었습니다. 바로 보내보세요.' : status === 'recovering' ? '연결을 자동 복구하고 있습니다. 잠시 기다려 주세요.' : wakingServer && status === 'starting' ? '서버를 깨우고 있어요. 잠시만 기다려 주세요.' : '기기가 연결되면 전송을 시작할 수 있어요.'}</span><i /></div>
            {browsingArchive && <div className="archive-banner" role="note"><strong>{selectedRoom?.name || '이전 대화방'} 기록을 보고 있어요.</strong><p>다시 보내려면 같은 기기와 QR 또는 코드로 연결하세요.</p><button onClick={() => selectRoom()}>현재 연결로 돌아가기 <Icon name="arrow" size={14} /></button></div>}
            {error && <div className="error-banner" role="alert"><span>{error}</span><button onClick={() => setError('')} aria-label="알림 닫기"><Icon name="close" size={15} /></button></div>}
            {historyWarning && <div className="error-banner" role="note">{historyWarning}</div>}
            <TransferHistory key={`${generation.current}:${browsingArchive ? selectedPairId : activePairId || 'waiting'}:${archiveRevision}`} items={visibleItems} copy={copy} cancel={cancelTransfer}>
              {archiveLoading ? <div className="archive-loading" role="status">기록을 불러오고 있어요.</div> : visibleItems.length === 0 ? <div className="empty-state"><div className="empty-illustration"><div className="orbit" /><div className="floating-small"><Icon name="image" size={22} /></div><div className="floating-file"><Icon name="file" size={38} /></div><div className="floating-send"><Icon name="send" size={21} /></div></div><h3>{browsingArchive ? '저장된 기록이 없어요' : connected ? '첫 번째 자료를 보내보세요' : '옮기고 싶은 것, 무엇이든.'}</h3><p>링크를 붙여넣거나 파일을 끌어다 놓으세요.<br />자료는 연결된 기기로 바로 전달됩니다.</p><div className="type-chips"><span>텍스트</span><span>링크</span><span>이미지</span><span>파일</span></div></div> : null}
            </TransferHistory>
            <div className={`composer ${!canSend ? 'inactive' : ''}`}>
              <label className="sr-only" htmlFor="message">보낼 텍스트 또는 링크</label><textarea ref={textarea} id="message" placeholder={browsingArchive ? '이전 기록을 보는 중이에요. 현재 연결로 돌아가서 보내세요.' : connected ? '텍스트나 링크를 입력하세요. 어디서나 Ctrl/⌘+V로 이미지·파일도 바로 보낼 수 있어요.' : '기기 연결 후 텍스트나 링크를 입력하세요.'} value={text} maxLength={MAX_TEXT_LENGTH} disabled={!canSend} onChange={event => updateText(event.target.value)} onKeyDown={event => {
                if (event.nativeEvent.isComposing || event.keyCode === 229 || event.key !== 'Enter') return;
                if (event.ctrlKey || event.metaKey || (enterToSend && !event.shiftKey && !event.altKey)) { event.preventDefault(); sendText(); }
              }} onPaste={event => { const pasted = clipboardFiles(event.clipboardData); if (pasted.length) { event.preventDefault(); files(pasted); } }} />
              <div className="composer-toolbar"><input ref={input} className="sr-only" type="file" id="files" multiple disabled={!canSend} onChange={event => { const picked = Array.from(event.target.files || []); if (picked.length) files(picked); event.target.value = ''; }} /><button className="attach-button" disabled={!canSend} onClick={() => input.current?.click()}><Icon name="paperclip" size={18} />파일 첨부</button><label className="sr-only" htmlFor="files">전송할 파일 선택</label><label className="enter-toggle"><input type="checkbox" checked={enterToSend} onChange={event => toggleEnterToSend(event.target.checked)} />Enter 전송</label>{text.length > 0 && <span className={`char-count ${text.length > MAX_TEXT_LENGTH * 0.9 ? 'near-limit' : ''}`}>{text.length.toLocaleString()} / {MAX_TEXT_LENGTH.toLocaleString()}</span>}<span className="shortcut">{enterToSend ? 'Enter 전송 · Shift+Enter 줄바꿈' : 'Ctrl / ⌘ + Enter'}</span><button className="send-button" disabled={!canSend || !text.trim()} onClick={sendText}>보내기<Icon name="arrow" size={17} /></button></div>
            </div>
            <div className="transfer-footnote"><Icon name="shield" size={13} /><span>기록은 이 브라우저에 저장돼요.</span><span className="file-limit">파일당 최대 {formatBytes(config?.maxFileSize || 209715200)}</span></div>
          </div>
        </section>
      </div>
      <section className="benefits" aria-label="QuickDrop의 특징"><div><span className="benefit-icon"><Icon name="bolt" size={19} /></span><div><h3>열고, 연결하고, 끝.</h3><p>앱 설치나 회원가입 없이 바로 시작</p></div></div><div><span className="benefit-icon"><Icon name="lock" size={18} /></span><div><h3>내 자료는 내 기기에만</h3><p>서버 저장 없이 암호화하여 전송</p></div></div><div><span className="benefit-icon"><Icon name="monitor" size={19} /></span><div><h3>어떤 기기에서든</h3><p>PC, 휴대폰, 태블릿 사이 양방향 전송</p></div></div></section>
    </main>
    <footer><span>QuickDrop <span className="footer-dot">·</span> 작은 연결, 가벼운 일상.</span><span><i />두 기기에서 이 페이지를 열어두세요.</span></footer>
    {notice && <div className="toast" role="status"><Icon name="check" size={17} />{notice}</div>}
    {dragging && <div className="drop-overlay"><Icon name="upload" size={55} /><h2>{canSend ? '여기에 놓으면 바로 전송됩니다' : browsingArchive ? '현재 연결 대화방으로 돌아가세요' : '다른 기기를 먼저 연결하세요'}</h2><p>파일은 연결된 기기로 안전하게 전달됩니다.</p></div>}
    <dialog ref={dialog} onCancel={() => setHelp(false)} onClose={() => { setHelp(false); helpButton.current?.focus(); }} aria-labelledby="help-title"><div className="dialog-title"><h2 id="help-title">세 단계면 충분해요</h2><button className="icon-button" onClick={() => setHelp(false)} aria-label="사용 방법 닫기"><Icon name="close" /></button></div><ol><li><strong>두 기기에서 QuickDrop을 여세요.</strong><p>휴대폰, PC, 태블릿 모두 같은 방법으로 사용해요. PC끼리도 가능합니다.</p></li><li><strong>QR을 스캔하거나 6자리 코드를 입력하세요.</strong><p>연결됨 표시가 양쪽에 나타날 때까지 기다려주세요.</p></li><li><strong>텍스트, 링크, 파일을 보내세요.</strong><p>파일 첨부, 드래그 앤 드롭, 어디서나 Ctrl/⌘+V 붙여넣기와 이미지 확대 보기를 지원해요.</p></li></ol><div className="help-note">이전 대화방에서 상대별 기록을 열고 이름을 붙일 수 있어요. 다른 기기와 연결했다가 돌아와도 같은 브라우저끼리 연결하면 그 상대의 기록을 불러옵니다. 대화방은 새 기기를 연결해도 자동 삭제하지 않으며, 대화방당 최근 300개 기록과 받은 파일 합계 200MB를 이 브라우저에 보관해요. 공간이 부족하면 파일 내용부터 지워집니다. 시크릿 모드, 브라우저 데이터 삭제, 주소 변경 시에는 기록을 유지할 수 없어요. 필요한 파일은 다운로드하고 공용 기기에서는 기록 비우기를 눌러 주세요.</div>{['localhost', '127.0.0.1'].includes(location.hostname) && <p className="local-note">현재 로컬 주소로 실행 중입니다. 휴대폰에서 QR로 연결하려면 두 기기에서 접근할 수 있는 HTTPS 주소를 사용하세요.</p>}<button className="primary-button full-width" onClick={() => setHelp(false)}>시작해 볼게요</button></dialog>
  </div>;
}
