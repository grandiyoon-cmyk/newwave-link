import { useState, useEffect, useRef } from "react";
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, X, Check, Link2, Instagram, Phone, MapPin, ExternalLink, Stamp } from "lucide-react";

const STORAGE_KEY = "multilink:profile-v1";

const DEFAULT_DATA = {
  name: "뉴웨이브컨설팅",
  role: "가맹거래사 · 디지털마케팅 컨설턴트",
  bio: "가맹사업 분쟁예방부터 SNS 마케팅까지, 소상공인의 든든한 동업자",
  avatarInitial: "뉴",
  location: "서울 은평구",
  links: [
    { id: "1", title: "가맹거래사 상담 신청", subtitle: "정보공개서 등록 · 계약서 검토", url: "https://newwave-consulting.example.com/consult", clicks: 0, featured: true },
    { id: "2", title: "인스타그램 바로가기", subtitle: "@newwave_consulting", url: "https://instagram.com/newwave_consulting", clicks: 0, featured: false },
    { id: "3", title: "디지털마케팅 패키지 안내", subtitle: "SNS 운영 · 콘텐츠 제작", url: "https://newwave-consulting.example.com/marketing", clicks: 0, featured: false },
    { id: "4", title: "카카오톡 채널", subtitle: "빠른 문의", url: "https://pf.kakao.com/_newwave", clicks: 0, featured: false },
  ],
};

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export default function MultiLinkPage() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [loaded, setLoaded] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingLink, setEditingLink] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileDraft, setProfileDraft] = useState(DEFAULT_DATA);
  const [saveState, setSaveState] = useState("idle"); // idle | saving | saved
  const saveTimer = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setData(JSON.parse(raw));
      }
    } catch (e) {
      // no saved data yet, keep defaults
    } finally {
      setLoaded(true);
    }
  }, []);

  const persist = (next) => {
    setData(next);
    setSaveState("saving");
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setSaveState("saved");
        setTimeout(() => setSaveState("idle"), 1500);
      } catch (e) {
        setSaveState("idle");
      }
    }, 300);
  };

  const handleLinkClick = (link) => {
    if (editMode) return;
    const next = {
      ...data,
      links: data.links.map((l) => (l.id === link.id ? { ...l, clicks: (l.clicks || 0) + 1 } : l)),
    };
    persist(next);
    window.open(link.url, "_blank", "noopener,noreferrer");
  };

  const moveLink = (index, dir) => {
    const next = [...data.links];
    const swap = index + dir;
    if (swap < 0 || swap >= next.length) return;
    [next[index], next[swap]] = [next[swap], next[index]];
    persist({ ...data, links: next });
  };

  const deleteLink = (id) => {
    persist({ ...data, links: data.links.filter((l) => l.id !== id) });
  };

  const saveLink = (draft) => {
    let next;
    if (draft.id) {
      next = { ...data, links: data.links.map((l) => (l.id === draft.id ? { ...draft } : l)) };
    } else {
      next = { ...data, links: [...data.links, { ...draft, id: uid(), clicks: 0 }] };
    }
    persist(next);
    setEditingLink(null);
  };

  const saveProfile = () => {
    persist({ ...data, ...profileDraft });
    setEditingProfile(false);
  };

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F2F0EB]">
        <div className="text-[#1A1A1A]/40 font-mono text-sm tracking-widest animate-pulse">LOADING…</div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center px-5 py-10"
      style={{
        fontFamily: "'Noto Sans KR', sans-serif",
        background: "linear-gradient(180deg, #FBFAF7 0%, #EFEAE0 100%)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;700&family=Noto+Sans+KR:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap');
        .serif-kr { font-family: 'Noto Serif KR', serif; }
        .mono { font-family: 'DM Mono', monospace; }
      `}</style>

      {/* top bar: edit toggle */}
      <div className="w-full max-w-[420px] flex items-center justify-end mb-3">
        <button
          onClick={() => setEditMode((v) => !v)}
          className={`mono text-[11px] px-3 py-1.5 rounded-full border transition-colors ${
            editMode ? "bg-[#1A1A1A] text-white border-[#1A1A1A]" : "border-[#1A1A1A]/20 text-[#1A1A1A]/60 hover:bg-[#1A1A1A]/5"
          }`}
        >
          {editMode ? "편집 완료" : "편집하기"}
        </button>
      </div>

      <div className="w-full max-w-[420px] flex flex-col items-center">
        {/* avatar + profile (no card, linktree-style flat) */}
        <div className="w-24 h-24 rounded-full bg-[#1A1A1A] flex items-center justify-center serif-kr text-white text-3xl mb-4 shadow-lg">
          {data.avatarInitial}
        </div>

        {!editingProfile ? (
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[17px] font-bold text-[#1A1A1A] leading-tight flex items-center gap-1.5">
              {data.name}
              <Stamp size={14} className="text-[#8C2F2F]" />
            </h1>
            <p className="text-[13px] text-[#1A1A1A]/60 mt-1">{data.role}</p>
            <p className="text-[13px] text-[#1A1A1A]/70 mt-2.5 leading-relaxed max-w-[300px]">{data.bio}</p>
            {data.location && (
              <div className="flex items-center gap-1 mt-2 text-[11px] text-[#1A1A1A]/40">
                <MapPin size={11} />
                <span>{data.location}</span>
              </div>
            )}
            {editMode && (
              <button
                onClick={() => {
                  setProfileDraft(data);
                  setEditingProfile(true);
                }}
                className="mt-3 mono text-[11px] text-[#1A1A1A]/50 underline flex items-center gap-1"
              >
                <Pencil size={11} /> 프로필 수정
              </button>
            )}
          </div>
        ) : (
          <div className="w-full bg-white rounded-2xl p-4 text-left space-y-2.5 shadow-sm">
            <Field label="이름" value={profileDraft.name} onChange={(v) => setProfileDraft({ ...profileDraft, name: v })} />
            <Field label="이니셜(아바타)" value={profileDraft.avatarInitial} onChange={(v) => setProfileDraft({ ...profileDraft, avatarInitial: v.slice(0, 2) })} />
            <Field label="직함/역할" value={profileDraft.role} onChange={(v) => setProfileDraft({ ...profileDraft, role: v })} />
            <Field label="소개" value={profileDraft.bio} onChange={(v) => setProfileDraft({ ...profileDraft, bio: v })} textarea />
            <Field label="위치" value={profileDraft.location} onChange={(v) => setProfileDraft({ ...profileDraft, location: v })} />
            <div className="flex gap-2 pt-1">
              <button onClick={saveProfile} className="flex-1 bg-[#1A1A1A] text-white text-[12px] py-2 rounded-lg flex items-center justify-center gap-1">
                <Check size={13} /> 저장
              </button>
              <button onClick={() => setEditingProfile(false)} className="px-3 text-[12px] text-[#1A1A1A]/50">
                취소
              </button>
            </div>
          </div>
        )}

        {/* links - pill buttons, linktree style */}
        <div className="w-full mt-7 space-y-3.5">
          {data.links.map((link, i) => (
            <div key={link.id} className="relative">
              <button
                onClick={() => handleLinkClick(link)}
                disabled={editMode}
                className={`w-full text-center rounded-full px-5 py-4 transition-all flex items-center justify-center gap-2 font-medium text-[14px] ${
                  link.featured
                    ? "bg-[#8C2F2F] text-white shadow-md hover:scale-[1.02]"
                    : "bg-white text-[#1A1A1A] border border-[#1A1A1A]/10 shadow-sm hover:scale-[1.02] hover:shadow-md"
                } ${editMode ? "cursor-default hover:scale-100" : "cursor-pointer"}`}
              >
                <span className="truncate">{link.title}</span>
                {link.subtitle && !editMode && (
                  <span className={`text-[11px] truncate ${link.featured ? "text-white/70" : "text-[#1A1A1A]/40"}`}>· {link.subtitle}</span>
                )}
                {editMode && <span className="mono text-[10px] flex-shrink-0 opacity-50">({link.clicks || 0})</span>}
              </button>

              {editMode && (
                <div className="flex items-center gap-1 mt-1.5 justify-center">
                  <IconBtn onClick={() => moveLink(i, -1)} disabled={i === 0}>
                    <ArrowUp size={13} />
                  </IconBtn>
                  <IconBtn onClick={() => moveLink(i, 1)} disabled={i === data.links.length - 1}>
                    <ArrowDown size={13} />
                  </IconBtn>
                  <IconBtn onClick={() => setEditingLink({ ...link })}>
                    <Pencil size={13} />
                  </IconBtn>
                  <IconBtn onClick={() => deleteLink(link.id)} danger>
                    <Trash2 size={13} />
                  </IconBtn>
                </div>
              )}
            </div>
          ))}

          {editMode && (
            <button
              onClick={() => setEditingLink({ id: null, title: "", subtitle: "", url: "", featured: false })}
              className="w-full rounded-full px-5 py-3.5 border-2 border-dashed border-[#1A1A1A]/20 text-[#1A1A1A]/50 text-[13px] flex items-center justify-center gap-2 hover:border-[#1A1A1A]/40"
            >
              <Plus size={15} /> 링크 추가
            </button>
          )}
        </div>

        {/* footer brand mark, linktree-style small wordmark at bottom */}
        <div className="mt-10 flex items-center gap-1.5 text-[#1A1A1A]/30">
          <Link2 size={12} />
          <span className="mono text-[10px] tracking-wide">newwave.link</span>
        </div>
      </div>

      {/* edit link modal */}
      {editingLink !== null && (
        <LinkEditor link={editingLink} onSave={saveLink} onClose={() => setEditingLink(null)} />
      )}
    </div>
  );
}

function Field({ label, value, onChange, textarea }) {
  return (
    <label className="block">
      <span className="mono text-[10px] text-[#1A1A1A]/50 uppercase tracking-wide">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={2}
          className="w-full mt-1 border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#C9A227] resize-none"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full mt-1 border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
        />
      )}
    </label>
  );
}

function IconBtn({ children, onClick, disabled, danger }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`p-1.5 rounded-md border ${
        disabled
          ? "opacity-30 border-[#0F1B2D]/10 text-[#0F1B2D]/30"
          : danger
          ? "border-[#8C2F2F]/30 text-[#8C2F2F] hover:bg-[#8C2F2F]/10"
          : "border-[#0F1B2D]/15 text-[#0F1B2D]/60 hover:bg-[#0F1B2D]/5"
      }`}
    >
      {children}
    </button>
  );
}

function LinkEditor({ link, onSave, onClose }) {
  const [draft, setDraft] = useState(link);
  const isNew = !link.id;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4 z-50" onClick={onClose}>
      <div
        className="bg-[#F7F5F0] rounded-2xl p-6 w-full max-w-[380px]"
        style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="serif-kr text-[16px] font-bold text-[#1A1A1A]">{isNew ? "링크 추가" : "링크 수정"}</h2>
          <button onClick={onClose}>
            <X size={18} className="text-[#1A1A1A]/40" />
          </button>
        </div>
        <div className="space-y-3">
          <Field label="제목" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} />
          <Field label="부제 (선택)" value={draft.subtitle || ""} onChange={(v) => setDraft({ ...draft, subtitle: v })} />
          <Field label="URL" value={draft.url} onChange={(v) => setDraft({ ...draft, url: v })} />
          <label className="flex items-center gap-2 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={!!draft.featured}
              onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
              className="accent-[#8C2F2F]"
            />
            <span className="text-[12px] text-[#1A1A1A]/70">강조 버튼으로 표시 (메인 CTA)</span>
          </label>
        </div>
        <button
          onClick={() => draft.title && draft.url && onSave(draft)}
          disabled={!draft.title || !draft.url}
          className="w-full mt-5 bg-[#0F1B2D] text-[#F7F5F0] text-[13px] py-2.5 rounded-lg flex items-center justify-center gap-1.5 disabled:opacity-40"
        >
          <Check size={14} /> 저장
        </button>
      </div>
    </div>
  );
}
