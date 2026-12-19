import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Transfer } from '../shared/protocol';
import { isDownloadable, type ReceivedFile } from './downloads';
import { Icon } from './icons';
import { formatBytes, TransferCard } from './TransferCard';
import { filterTransfers, type HistoryFilter } from './ux-helpers';

type Job = { controller: AbortController; files: ReceivedFile[] };
type SavedZip = { url: string; name: string; files: ReceivedFile[] };

export function TransferHistory({ items, copy, cancel, children }: { items: Transfer[]; copy: (value: string) => void; cancel: (id: string) => void; children?: ReactNode }) {
  const files = useMemo(() => items.filter(isDownloadable), [items]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [working, setWorking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState<SavedZip>();
  const [filter, setFilter] = useState<HistoryFilter>('all');
  const [query, setQuery] = useState('');
  const [unreadBelow, setUnreadBelow] = useState(0);
  const [previewItem, setPreviewItem] = useState<Transfer | null>(null);
  const job = useRef<Job | undefined>(undefined);
  const savedRef = useRef<SavedZip | undefined>(undefined);
  const allCheckbox = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const pinnedToBottom = useRef(true);
  const prevCount = useRef(items.length);
  const selectedFiles = files.filter(file => selected.has(file.id));
  const filteredItems = useMemo(() => filterTransfers(items, filter, query), [items, filter, query]);
  const isFiltered = filter !== 'all' || query.trim().length > 0;

  const releaseSaved = useCallback(() => {
    if (savedRef.current) URL.revokeObjectURL(savedRef.current.url);
    savedRef.current = undefined;
    setSaved(undefined);
  }, []);
  useEffect(() => () => {
    job.current?.controller.abort();
    job.current = undefined;
    if (savedRef.current) URL.revokeObjectURL(savedRef.current.url);
  }, []);
  useEffect(() => {
    const available = new Map(files.map(file => [file.id, file.blob]));
    const invalid = (list: ReceivedFile[]) => list.some(file => available.get(file.id) !== file.blob);
    setSelected(previous => [...previous].some(id => !available.has(id)) ? new Set([...previous].filter(id => available.has(id))) : previous);
    if (job.current && invalid(job.current.files)) {
      job.current.controller.abort(); job.current = undefined; setWorking(false);
    }
    if (savedRef.current && invalid(savedRef.current.files)) releaseSaved();
  }, [files, releaseSaved]);
  useEffect(() => {
    if (allCheckbox.current) allCheckbox.current.indeterminate = selectedFiles.length > 0 && selectedFiles.length < files.length;
  }, [selectedFiles.length, files.length]);
  useEffect(() => {
    if (previewItem && !items.some(item => item.id === previewItem.id && item.url === previewItem.url)) setPreviewItem(null);
  }, [items, previewItem]);
  useEffect(() => {
    const node = lightboxRef.current;
    if (!node) return;
    if (previewItem?.url && !node.open) node.showModal();
    else if (!previewItem?.url && node.open) node.close();
  }, [previewItem]);
  useEffect(() => {
    const container = historyRef.current;
    const added = items.length - prevCount.current;
    prevCount.current = items.length;
    if (!container || added <= 0 || isFiltered) return;
    const newest = items.at(-1);
    if (pinnedToBottom.current || newest?.direction === 'sent') {
      container.scrollTop = container.scrollHeight;
      setUnreadBelow(0);
    } else {
      setUnreadBelow(value => value + added);
    }
  }, [items, isFiltered]);
  const toggle = useCallback((id: string) => setSelected(previous => {
    const next = new Set(previous); if (next.has(id)) next.delete(id); else next.add(id); return next;
  }), []);
  const openPreview = useCallback((item: Transfer) => {
    if (item.url) setPreviewItem(item);
  }, []);
  const scrollToLatest = useCallback(() => {
    const container = historyRef.current;
    if (container) container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    pinnedToBottom.current = true;
    setUnreadBelow(0);
  }, []);

  async function download(list: ReceivedFile[]) {
    if (!list.length || job.current) return;
    const current: Job = { controller: new AbortController(), files: list };
    job.current = current; releaseSaved(); setError(''); setProgress(0); setWorking(true);
    try {
      const { createDownloadZip } = await import('./download-zip');
      const blob = await createDownloadZip(list, current.controller.signal, percent => { if (job.current === current) setProgress(percent); });
      if (job.current !== current || current.controller.signal.aborted) return;
      const value: SavedZip = { url: URL.createObjectURL(blob), name: `quickdrop-${new Date().toISOString().replace(/[:.]/g, '-')}.zip`, files: list };
      savedRef.current = value; setSaved(value);
      const link = document.createElement('a'); link.href = value.url; link.download = value.name;
      document.body.append(link); link.click(); link.remove();
    } catch (cause) {
      if (!current.controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'ZIP을 만들 수 없습니다. 파일을 나누어 선택해 다시 시도하세요.');
    } finally {
      if (job.current === current) { job.current = undefined; setWorking(false); }
    }
  }

  return <>
    {files.length > 0 && <div className="download-toolbar" aria-label="받은 파일 다운로드">
      <div className="download-actions">
        <label className="download-select-all"><input ref={allCheckbox} type="checkbox" checked={selectedFiles.length === files.length} disabled={working} onChange={event => setSelected(event.target.checked ? new Set(files.map(file => file.id)) : new Set())} />전체 선택</label>
        <button className="download-button" disabled={working || !selectedFiles.length} onClick={() => void download(selectedFiles)}><Icon name="download" size={15} />선택 다운로드 ({selectedFiles.length})</button>
        <button className="download-button download-all" disabled={working} onClick={() => void download(files)}>전체 다운로드 ({files.length})</button>
      </div>
      <p className="download-hint">보관 중인 받은 파일을 ZIP 하나로 저장해요.</p>
    </div>}
    {working && <div className="zip-progress" role="status"><span>ZIP 준비 중 · {progress}%</span><progress value={progress} max={100} aria-label="ZIP 준비 진행률" /><button onClick={() => { job.current?.controller.abort(); job.current = undefined; setWorking(false); }}>취소</button></div>}
    {saved && <div className="zip-ready" role="status"><span>파일 {saved.files.length}개의 ZIP 다운로드를 시작했어요. 자동으로 저장되지 않으면</span><a href={saved.url} download={saved.name}>ZIP 다시 저장</a></div>}
    {error && <div className="error-banner" role="alert">{error}</div>}
    {items.length > 0 && <div className="history-filter-bar">
      <div className="filter-pills" role="group" aria-label="기록 필터">
        {([['all', '전체'], ['files', '파일'], ['messages', '텍스트·링크']] as const).map(([key, label]) => (
          <button key={key} type="button" className={`filter-pill ${filter === key ? 'active' : ''}`} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
        ))}
      </div>
      <div className="filter-search">
        <Icon name="search" size={14} />
        <label className="sr-only" htmlFor="history-search">전송 기록 검색</label>
        <input id="history-search" value={query} placeholder="파일명·내용 검색" onChange={event => setQuery(event.target.value)} />
        {query && <button type="button" className="filter-clear" onClick={() => setQuery('')} aria-label="검색어 지우기"><Icon name="close" size={13} /></button>}
      </div>
    </div>}
    <div className="history-wrap">
      <div ref={historyRef} className="history" aria-label="전송 기록" aria-live="polite" aria-relevant="additions" onScroll={event => {
        const el = event.currentTarget;
        const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 72;
        pinnedToBottom.current = nearBottom;
        if (nearBottom) setUnreadBelow(0);
      }}>
        {children || (filteredItems.length > 0
          ? filteredItems.map(item => <TransferCard key={item.id} item={item} copy={copy} cancel={cancel} selected={selected.has(item.id)} select={isDownloadable(item) ? toggle : undefined} selectionDisabled={working} onPreview={openPreview} />)
          : <div className="filter-empty"><p>조건에 맞는 기록이 없어요.</p><button type="button" onClick={() => { setFilter('all'); setQuery(''); }}>필터 초기화</button></div>)}
      </div>
      {unreadBelow > 0 && !isFiltered && <button type="button" className="jump-latest" onClick={scrollToLatest}><Icon name="chevronDown" size={15} />새 자료 {unreadBelow}개 보기</button>}
    </div>
    {previewItem?.url && <dialog ref={lightboxRef} className="lightbox-dialog" onCancel={() => setPreviewItem(null)} onClose={() => setPreviewItem(null)} onClick={event => { if (event.target === event.currentTarget) setPreviewItem(null); }} aria-labelledby="lightbox-title">
      <div className="lightbox-header">
        <div className="lightbox-meta"><strong id="lightbox-title">{previewItem.name || '이미지 미리보기'}</strong>{!!previewItem.size && <span>{formatBytes(previewItem.size)}</span>}</div>
        <div className="lightbox-actions">
          <a className="icon-button" href={previewItem.url} download={previewItem.name} aria-label={`${previewItem.name || '이미지'} 원본 다운로드`}><Icon name="download" size={18} /></a>
          <button type="button" className="icon-button" onClick={() => setPreviewItem(null)} aria-label="미리보기 닫기"><Icon name="close" size={18} /></button>
        </div>
      </div>
      <div className="lightbox-body"><img src={previewItem.url} alt={previewItem.name || '이미지 미리보기'} /></div>
    </dialog>}
  </>;
}
