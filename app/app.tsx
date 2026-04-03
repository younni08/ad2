"use client";

import { useState, useMemo } from "react";
import "./globals.css"; // Ensure this matches your CSS file path

const MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
const SEASONS = ['❄️ 겨울', '❄️ 겨울', '🌸 봄', '🌿 봄', '🌿 봄', '☀️ 여름', '☀️ 여름', '☀️ 여름', '🍂 가을', '🍂 가을', '🍂 가을', '❄️ 겨울'];
const DAYS = ['일', '월', '화', '수', '목', '금', '토'];

const VEN = {
  museum: {
    label: '시립 박물관', color: '#7B4F2E', bg: '#F5EDE6', icon: '🏛️', sub: '역사, 예술 및 전시',
    svg: `<svg viewBox="0 0 280 86" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="86" fill="#C0D4EC"/><ellipse cx="52" cy="17" rx="28" ry="11" fill="white" opacity="0.7"/><ellipse cx="75" cy="13" rx="20" ry="9" fill="white" opacity="0.7"/><ellipse cx="200" cy="19" rx="32" ry="10" fill="white" opacity="0.65"/><rect x="0" y="70" width="280" height="16" fill="#B0A080"/><rect x="38" y="28" width="204" height="46" fill="#E8DCC8"/><polygon points="30,28 250,28 140,6" fill="#D0BC9A"/><rect x="30" y="26" width="220" height="4" fill="#C0A87A"/><rect x="56" y="28" width="9" height="42" rx="2" fill="#EEE4D2"/><rect x="83" y="28" width="9" height="42" rx="2" fill="#F0E8D8"/><rect x="110" y="28" width="9" height="42" rx="2" fill="#EEE4D2"/><rect x="137" y="28" width="9" height="42" rx="2" fill="#F0E8D8"/><rect x="164" y="28" width="9" height="42" rx="2" fill="#EEE4D2"/><rect x="191" y="28" width="9" height="42" rx="2" fill="#F0E8D8"/><rect x="218" y="28" width="9" height="42" rx="2" fill="#EEE4D2"/><rect x="114" y="50" width="30" height="24" rx="2" fill="#8B6744"/><rect x="63" y="40" width="20" height="14" rx="2" fill="#A0C4E0"/><rect x="197" y="40" width="20" height="14" rx="2" fill="#A0C4E0"/><rect x="32" y="72" width="216" height="4" rx="1" fill="#C0A880"/><rect x="26" y="76" width="228" height="5" rx="1" fill="#B09870"/></svg>`
  },
  park: {
    label: '중앙 공원', color: '#1A6B4A', bg: '#E3F2EC', icon: '🌳', sub: '정원, 산책로 및 잔디밭',
    svg: `<svg viewBox="0 0 280 86" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="86" fill="#A8CCEA"/><ellipse cx="55" cy="16" rx="28" ry="12" fill="white" opacity="0.75"/><ellipse cx="78" cy="12" rx="20" ry="10" fill="white" opacity="0.75"/><ellipse cx="200" cy="18" rx="30" ry="11" fill="white" opacity="0.7"/><ellipse cx="220" cy="14" rx="20" ry="9" fill="white" opacity="0.7"/><ellipse cx="140" cy="110" rx="160" ry="58" fill="#4A9E5C"/><ellipse cx="290" cy="105" rx="120" ry="52" fill="#3D8A4E"/><ellipse cx="0" cy="105" rx="100" ry="44" fill="#5BAD6A"/><path d="M108,86 Q124,62 138,52 Q150,43 162,86" fill="#C4A070" opacity="0.85"/><rect x="26" y="52" width="9" height="34" fill="#7A5230"/><ellipse cx="31" cy="45" rx="20" ry="21" fill="#2C7430"/><ellipse cx="22" cy="53" rx="13" ry="15" fill="#388038"/><rect x="220" y="57" width="8" height="28" fill="#7A5230"/><ellipse cx="224" cy="50" rx="17" ry="19" fill="#2C7430"/><ellipse cx="234" cy="55" rx="12" ry="14" fill="#3E9040"/><rect x="162" y="58" width="7" height="22" fill="#7A5230"/><ellipse cx="166" cy="51" rx="13" ry="15" fill="#348038"/><rect x="125" y="65" width="30" height="4" rx="2" fill="#7A5230"/><rect x="128" y="69" width="4" height="8" fill="#6B4520"/><rect x="148" y="69" width="4" height="8" fill="#6B4520"/><rect x="127" y="69" width="22" height="2" rx="1" fill="#5A3818"/><ellipse cx="70" cy="77" rx="5" ry="2" fill="#60A048" opacity="0.6"/><ellipse cx="195" cy="75" rx="7" ry="2" fill="#60A048" opacity="0.5"/></svg>`
  },
  forest: {
    label: '소나무 숲', color: '#2D5A27', bg: '#E8F2E7', icon: '🌲', sub: '오래된 소나무와 야생동물',
    svg: `<svg viewBox="0 0 280 86" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="86" fill="#1A3A28"/><rect y="58" width="280" height="28" fill="#132A1C"/><ellipse cx="140" cy="66" rx="200" ry="24" fill="#1A3820" opacity="0.8"/><polygon points="14,68 32,22 50,68" fill="#1A4820"/><polygon points="18,68 32,30 46,68" fill="#255A26"/><polygon points="9,68 32,34 55,68" fill="#1C4E20" opacity="0.65"/><polygon points="50,68 68,18 86,68" fill="#1A4820"/><polygon points="54,68 68,26 82,68" fill="#255A26"/><polygon points="46,68 68,30 90,68" fill="#1C4E20" opacity="0.6"/><polygon points="96,68 120,8 144,68" fill="#183E18"/><polygon points="100,68 120,16 140,68" fill="#225022"/><polygon points="92,68 120,20 148,68" fill="#1C4A1C" opacity="0.6"/><polygon points="145,68 168,14 191,68" fill="#1A4820"/><polygon points="149,68 168,22 187,68" fill="#255A26"/><polygon points="141,68 168,26 195,68" fill="#1C4E20" opacity="0.65"/><polygon points="194,68 214,20 234,68" fill="#1A4820"/><polygon points="198,68 214,28 230,68" fill="#225428"/><polygon points="190,68 214,32 238,68" fill="#1C4E20" opacity="0.6"/><polygon points="238,68 256,25 274,68" fill="#1A4820"/><polygon points="241,68 256,32 271,68" fill="#255A26"/><rect x="28" y="60" width="8" height="10" fill="#3E2208"/><rect x="64" y="60" width="8" height="10" fill="#3E2208"/><rect x="116" y="58" width="8" height="12" fill="#342005"/><rect x="164" y="60" width="8" height="10" fill="#3E2208"/><rect x="210" y="60" width="8" height="10" fill="#3E2208"/><ellipse cx="75" cy="70" rx="55" ry="7" fill="#0F2018" opacity="0.5"/><ellipse cx="200" cy="70" rx="55" ry="7" fill="#0F2018" opacity="0.5"/><circle cx="28" cy="38" r="1.5" fill="#80E880" opacity="0.35"/><circle cx="175" cy="34" r="1.5" fill="#80E880" opacity="0.3"/><circle cx="245" cy="40" r="1.5" fill="#80E880" opacity="0.3"/></svg>`
  }
};

type VenueKey = keyof typeof VEN;
type BaseEvent = (typeof events)[number];
type TrackedEvent = BaseEvent & { _t: number };

const events = [
  { id: 1, v: 'museum', title: '고대 문명', s: '2025-01-10', e: '2025-02-02', t: '오전 10시–오후 5시', tag: '전시', free: false, price: '₩5,000', desc: '이집트, 그리스, 로마의 3,000년 역사 유물을 둘러보는 여정입니다. 전 연령을 위한 체험 구역이 포함되어 있습니다.' },
  { id: 2, v: 'park', title: '새해맞이 동네 걷기', s: '2025-01-19', e: '2025-01-19', t: '오전 9시–오전 11시', tag: '걷기', free: true, desc: '서리가 내린 공원 길을 이웃과 함께 걸으며 새해를 시작하세요. 도착 시 따뜻한 코코아가 제공됩니다!' },
  { id: 3, v: 'forest', title: '겨울 철새 관찰', s: '2025-02-08', e: '2025-02-09', t: '오전 7시–오전 10시', tag: '자연', free: true, desc: '경험 많은 자연주의자들과 함께 소나무 숲에서 겨울 철새를 찾아보세요. 쌍안경과 도감이 제공됩니다.' },
  { id: 4, v: 'museum', title: '사진과 기억', s: '2025-02-14', e: '2025-03-09', t: '오전 10시–오후 6시', tag: '예술', free: false, price: '₩3,000', desc: '지역 사진작가들이 개인과 집단의 기억을 탐구하는 작품을 선보입니다. 2월 14일 작가와의 만남 행사가 있습니다.' },
  { id: 5, v: 'forest', title: '봄맞이 숲 환경정화', s: '2025-03-15', e: '2025-03-15', t: '오전 9시–오후 12시', tag: '자원봉사', free: true, desc: '숲길과 개울을 청소하는 커뮤니티 봉사활동입니다. 장갑과 쓰레기봉투가 제공되며, 가족 단위 참가자를 환영합니다!' },
  { id: 6, v: 'park', title: '봄꽃 축제', s: '2025-03-22', e: '2025-03-24', t: '오전 11시–오후 6시', tag: '축제', free: true, desc: '라이브 포크 음악, 수공예품 마켓, 전통 먹거리와 함께 벚꽃 시즌을 축하하는 3일간의 아름다운 축제입니다.' },
  { id: 7, v: 'forest', title: '야생화 산책 및 피크닉', s: '2025-04-05', e: '2025-04-05', t: '오전 10시–오후 2시', tag: '걷기', free: true, desc: '전문가의 안내로 야생화를 찾아보고 숲 속 공터에서 함께 피크닉을 즐깁니다. 누구나 환영합니다!' },
  { id: 8, v: 'museum', title: '지역의 역사: 100년', s: '2025-04-12', e: '2025-05-11', t: '오전 9시–오후 5시', tag: '전시', free: false, price: '₩4,000', desc: '우리 동네 100년의 역사를 보여주는 100주년 기념 사진, 지도, 그리고 지역 주민들의 개인 일기가 전시됩니다.' },
  { id: 9, v: 'park', title: '지구의 날 나무 심기', s: '2025-04-22', e: '2025-04-22', t: '오전 9시–오후 1시', tag: '자원봉사', free: true, desc: '공원 곳곳에 200그루의 새 나무와 야생화를 심는 뜻깊은 활동입니다. 도구와 묘목이 제공됩니다.' },
  { id: 10, v: 'forest', title: '숲속 요가 시리즈', s: '2025-05-03', e: '2025-05-31', t: '오전 5:30–오전 7시', tag: '건강', free: false, price: '₩2,000/회', desc: '5월 한 달간 매주 토요일 소나무 숲에서 일출 요가 세션이 열립니다. 초보자도 환영합니다. 개인 매트를 지참해주세요.' },
  { id: 11, v: 'park', title: '어린이 자연 체험의 날', s: '2025-05-17', e: '2025-05-18', t: '오전 10시–오후 4시', tag: '가족', free: true, desc: '4~12세 어린이를 위한 야외 게임, 자연 공예, 곤충 채집, 스토리텔링이 이틀간 가득 펼쳐집니다.' },
  { id: 12, v: 'museum', title: '과학 호기심 페어', s: '2025-06-07', e: '2025-06-08', t: '오전 10시–오후 5시', tag: '과학', free: false, price: '₩3,500', desc: '호기심 많은 아이들을 위한 직접 체험하는 과학 시연, 실험, 인터랙티브 워크샵이 준비되어 있습니다.' },
  { id: 13, v: 'forest', title: '한여름 밤의 산책', s: '2025-06-21', e: '2025-06-21', t: '오후 8시–오후 10시', tag: '스페셜', free: true, desc: '랜턴을 들고 숲을 거닐며 중간중간 이야기를 듣는 사랑받는 하지 연례 행사입니다.' },
  { id: 14, v: 'park', title: '여름 콘서트 시리즈', s: '2025-07-05', e: '2025-07-27', t: '오후 5시–오후 8시', tag: '음악', free: true, desc: '7월 매주 일요일 — 지역 포크, 재즈, 인디 밴드의 야외 콘서트가 열립니다. 돗자리와 피크닉 바구니를 가져오세요!' },
  { id: 15, v: 'museum', title: '전통 공예 워크샵', s: '2025-07-19', e: '2025-07-20', t: '오후 1시–오후 4시', tag: '워크샵', free: false, price: '₩6,000', desc: '지역 장인으로부터 한국 전통 도자기, 직조, 한지 공예를 이틀에 걸쳐 배울 수 있는 워크샵입니다.' },
  { id: 16, v: 'forest', title: '버섯 채집 산책', s: '2025-08-09', e: '2025-08-10', t: '오전 8시–오전 11시', tag: '자연', free: false, price: '₩3,000', desc: '이틀 아침 동안 전문가의 지도를 받으며 소나무 숲에서 버섯을 식별하고 채집합니다.' },
  { id: 17, v: 'park', title: '가을 수확 농부 시장', s: '2025-08-23', e: '2025-08-24', t: '오전 9시–오후 2시', tag: '마켓', free: true, desc: '인근 농장의 지역 농산물, 수제 물품, 맛있는 길거리 음식을 만나볼 수 있는 농부 시장입니다.' },
  { id: 18, v: 'museum', title: '가을의 색 사진전', s: '2025-09-13', e: '2025-10-05', t: '오전 10시–오후 5시', tag: '예술', free: false, price: '₩4,000', desc: '가을 풍경을 탐구하는 사진 워크샵과 전시입니다. 커뮤니티 전시를 위해 직접 찍은 사진을 제출해보세요.' },
  { id: 19, v: 'park', title: '가을 피트니스 챌린지', s: '2025-09-27', e: '2025-09-27', t: '오전 8시–오후 12시', tag: '스포츠', free: false, price: '₩3,000', desc: '모든 운동 수준에 열려있는 공원 트레일 10K 달리기입니다. 완주자 전원에게 메달과 다과가 제공됩니다.' },
  { id: 20, v: 'forest', title: '가을 낙엽 밤 산책', s: '2025-10-11', e: '2025-10-12', t: '오후 5시–오후 7시', tag: '자연', free: true, desc: '자연주의 가이드와 함께 붉게 물든 가을 숲의 캐노피 아래를 걷습니다. 산책 후 따뜻한 음료가 제공됩니다.' },
  { id: 21, v: 'park', title: '할로윈 가족 축제', s: '2025-10-25', e: '2025-10-26', t: '오후 2시–오후 6시', tag: '축제', free: true, desc: '상금이 걸린 공원 코스튬 퍼레이드, 호박 조각, 가족을 위한 오싹한 스토리텔링이 열립니다.' },
  { id: 22, v: 'museum', title: '고고학 오픈 데이', s: '2025-11-08', e: '2025-11-09', t: '오전 10시–오후 4시', tag: '전시', free: false, price: '₩2,000', desc: '이틀간 유물 복원 과정을 라이브로 관람하고 고고학 컬렉션의 무대 뒤 모습을 확인할 수 있습니다.' },
  { id: 23, v: 'museum', title: '어린이 미술 워크샵', s: '2025-11-22', e: '2025-11-23', t: '오전 10시–오후 3시', tag: '워크샵', free: false, price: '₩2,500', desc: '6~14세의 꼬마 예술가들이 박물관 소장품에서 영감을 받아 이틀에 걸쳐 직접 작품을 만들고 전시합니다.' },
  { id: 24, v: 'forest', title: '동지 모임', s: '2025-12-21', e: '2025-12-21', t: '오후 5시–오후 8시', tag: '스페셜', free: true, desc: '숲속 공터에 모여 모닥불을 피우고 동지를 기념합니다. 스토리텔링, 노래, 따뜻한 수프가 준비됩니다.' },
  { id: 25, v: 'museum', title: '새해 맞이 아트 쇼케이스', s: '2025-12-27', e: '2025-12-30', t: '오전 10시–오후 6시', tag: '예술', free: true, desc: '한 해 동안 지역 주민들이 만든 예술 작품을 전시합니다. 커뮤니티 초이스 어워드 투표가 진행됩니다.' },
  { id: 26, v: 'park', title: '연말 불꽃놀이', s: '2025-12-31', e: '2025-12-31', t: '오후 7시–오전 12:30', tag: '축제', free: true, desc: '공원에서 열리는 커뮤니티 불꽃놀이 및 새해 카운트다운 행사입니다. 오후 7시부터 푸드 스톨이 열립니다.' },
];

function pd(str: string) { return new Date(str + 'T00:00:00'); }

function fmtRange(s: string, e: string) {
  const sd = pd(s), ed = pd(e);
  if (s === e) return `${sd.getMonth() + 1}월 ${sd.getDate()}일`;
  if (sd.getMonth() === ed.getMonth()) return `${sd.getMonth() + 1}월 ${sd.getDate()}일 – ${ed.getDate()}일`;
  return `${sd.getMonth() + 1}월 ${sd.getDate()}일 – ${ed.getMonth() + 1}월 ${ed.getDate()}일`;
}

function dayInMon(dateStr: string, mon: number, yr: number) {
  const d = pd(dateStr), dim = new Date(yr, mon + 1, 0).getDate();
  if (d.getFullYear() < yr || (d.getFullYear() === yr && d.getMonth() < mon)) return 0;
  if (d.getFullYear() > yr || (d.getFullYear() === yr && d.getMonth() > mon)) return dim + 1;
  return d.getDate();
}

export default function CalendarApp() {
  const [cMon, setCMon] = useState(3); // April (index 3)
  const [cYear, setCYear] = useState(2025);
  const [actV, setActV] = useState('all');
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

  const changeMonth = (d: number) => {
    let newMon = cMon + d;
    let newYear = cYear;
    if (newMon > 11) { newMon = 0; newYear++; }
    if (newMon < 0) { newMon = 11; newYear--; }
    setCMon(newMon);
    setCYear(newYear);
  };

  const currentEvents = useMemo(() => {
    const mS = new Date(cYear, cMon, 1);
    const mE = new Date(cYear, cMon + 1, 0);
    return events.filter(ev => {
      if (actV !== 'all' && ev.v !== actV) return false;
      return pd(ev.s) <= mE && pd(ev.e) >= mS;
    });
  }, [cMon, cYear, actV]);

  const trackedEvents = useMemo(() => {
    const sorted = [...currentEvents].sort((a, b) => pd(a.s).getTime() - pd(b.s).getTime()) as TrackedEvent[];
    const tEnds: number[] = [];
    sorted.forEach(ev => {
      const sd = dayInMon(ev.s, cMon, cYear);
      let t = 0;
      while (t < tEnds.length && tEnds[t] >= sd) t++;
      ev._t = t;
      const ed = dayInMon(ev.e, cMon, cYear);
      if (t < tEnds.length) tEnds[t] = ed; else tEnds.push(ed);
    });
    return sorted;
  }, [currentEvents, cMon, cYear]);

  // Generate calendar grid
  const renderCalendarGrid = () => {
    const dim = new Date(cYear, cMon + 1, 0).getDate();
    const fd = new Date(cYear, cMon, 1).getDay();
    const today = new Date();

    const byDay: Record<number, TrackedEvent[]> = {};
    for (let d = 1; d <= dim; d++) {
      const dt = new Date(cYear, cMon, d);
      byDay[d] = trackedEvents.filter(ev => dt >= pd(ev.s) && dt <= pd(ev.e));
    }
    
    let maxT = 0;
    trackedEvents.forEach(ev => { if (ev._t > maxT) maxT = ev._t; });
    const nT = Math.min(maxT + 1, 3);
    const cellH = 26 + nT * 13 + nT * 1;

    const cells = [];
    
    // Empty cells for first week
    for (let i = 0; i < fd; i++) {
      cells.push(<div key={`emp-${i}`} className="cd emp" style={{ minHeight: `${cellH}px` }}></div>);
    }

    // Days of the month
    for (let d = 1; d <= dim; d++) {
      const colIdx = (fd + d - 1) % 7;
      const isTod = today.getDate() === d && today.getMonth() === cMon && today.getFullYear() === cYear;
      const isSun = colIdx === 0;
      const dayEvs = byDay[d] || [];
      const extra = dayEvs.filter(ev => ev._t >= nT).length;

      cells.push(
        <div key={`d-${d}`} className={`cd ${isTod ? 'tod' : ''} ${isSun ? 'sun' : ''}`} style={{ minHeight: `${cellH}px` }}>
          <div className="dnw"><span className="dn">{d}</span></div>
          <div className="ebars">
            {Array.from({ length: nT }).map((_, t) => {
              const ev = dayEvs.find(e => e._t === t);
              if (!ev) return <div key={`empty-${t}`} style={{ height: '12px', margin: '1px 0' }}></div>;
              
              const vc = VEN[ev.v as VenueKey];
              const evSd = pd(ev.s), evEd = pd(ev.e);
              const isEvStart = evSd.getDate() === d && evSd.getMonth() === cMon;
              const isEvEnd = evEd.getDate() === d && evEd.getMonth() === cMon;
              const isWeekEnd = colIdx === 6 || d === dim;
              const isWeekStart = colIdx === 0 || d === 1;
              const leftRound = isEvStart || isWeekStart;
              const rightRound = isEvEnd || isWeekEnd;
              
              let br = '', ml = '0', mr = '0';
              if (leftRound && rightRound) { br = '6px'; ml = '3px'; mr = '3px'; }
              else if (leftRound) { br = '6px 0 0 6px'; ml = '3px'; }
              else if (rightRound) { br = '0 6px 6px 0'; mr = '3px'; }
              
              return (
                <div 
                  key={`ev-${ev.id}-${t}`}
                  style={{ height: '12px', margin: `1px ${mr} 1px ${ml}`, borderRadius: br, background: vc.color, cursor: 'pointer', display: 'flex', alignItems: 'center', overflow: 'hidden' }}
                  onClick={(e) => { e.stopPropagation(); setSelectedEventId(ev.id); }}
                >
                  {leftRound && <span style={{ fontSize: '9px', fontWeight: 500, color: 'rgba(255,255,255,0.92)', paddingLeft: '5px', overflow: 'hidden', whiteSpace: 'nowrap' }}>{ev.title}</span>}
                </div>
              );
            })}
            {extra > 0 && <div style={{ fontSize: '9px', color: 'var(--muted)', paddingLeft: '4px', lineHeight: 1.2 }}>+{extra} 더보기</div>}
          </div>
        </div>
      );
    }
    return cells;
  };

  const activeEvent = selectedEventId ? events.find(e => e.id === selectedEventId) : null;
  const activeVC = activeEvent ? VEN[activeEvent.v as VenueKey] : null;

  return (
    <div id="app">
      {/* Header */}
      <div className="hdr">
        <div className="hdr-top">
          <div>
            <div className="hdr-title">지역 탐방</div>
            <div className="hdr-sub">이벤트 · {cYear}</div>
          </div>
          <div className="season" id="season">{SEASONS[cMon]}</div>
        </div>
        <div className="pills">
          <button className={`pill p-all ${actV === 'all' ? 'on' : ''}`} onClick={() => setActV('all')}>모든 장소</button>
          <button className={`pill p-museum ${actV === 'museum' ? 'on' : ''}`} onClick={() => setActV(actV === 'museum' ? 'all' : 'museum')}>
            <span className="pdot" style={{ background: 'var(--museum)' }}></span>박물관
          </button>
          <button className={`pill p-park ${actV === 'park' ? 'on' : ''}`} onClick={() => setActV(actV === 'park' ? 'all' : 'park')}>
            <span className="pdot" style={{ background: 'var(--park)' }}></span>공원
          </button>
          <button className={`pill p-forest ${actV === 'forest' ? 'on' : ''}`} onClick={() => setActV(actV === 'forest' ? 'all' : 'forest')}>
            <span className="pdot" style={{ background: 'var(--forest)' }}></span>숲
          </button>
        </div>
      </div>

      {/* Venues */}
      <div className="venues-wrap">
        <div className="sec-lbl">지역 명소</div>
        <div className="venues-row">
          {Object.entries(VEN).map(([k, v]) => {
            const cnt = events.filter(e => e.v === k).length;
            const isAct = actV === k;
            return (
              <div 
                key={k} 
                className="vc" 
                style={{ borderColor: isAct ? v.color : 'var(--border)', borderWidth: isAct ? '2px' : '1.5px' }} 
                onClick={() => setActV(actV === k ? 'all' : k)}
              >
                <div className="vc-ill" dangerouslySetInnerHTML={{ __html: v.svg }}></div>
                <div className="vc-info">
                  <div className="vc-name" style={{ color: v.color }}>{v.icon} {v.label}</div>
                  <div className="vc-sub">연간 {cnt}개의 이벤트</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Month Navigation */}
      <div className="mnav">
        <button onClick={() => changeMonth(-1)}>‹</button>
        <span className="mlbl">{cYear}년 {MONTHS[cMon]}</span>
        <button onClick={() => changeMonth(1)}>›</button>
        <span className="mcnt">{currentEvents.length}개의 이벤트</span>
      </div>

      {/* Calendar Grid */}
      <div className="cal-wrap">
        <div className="cgrid">
          {DAYS.map(d => <div key={d} className="ch">{d}</div>)}
          {renderCalendarGrid()}
        </div>
      </div>

      {/* Event List */}
      <div className="ev-section">
        <div className="ev-title">이달의 이벤트</div>
        <div className="ev-list">
          {!currentEvents.length ? (
            <div className="empty-ev">이번 달에는 이벤트가 없습니다.<br />다른 달을 확인하거나 필터를 해제해 보세요.</div>
          ) : (
            [...currentEvents].sort((a, b) => pd(a.s).getTime() - pd(b.s).getTime()).map(ev => {
              const vc = VEN[ev.v as VenueKey];
              return (
                <div key={ev.id} className="ecard" onClick={() => setSelectedEventId(ev.id)}>
                  <div className="estripe" style={{ background: vc.color }}></div>
                  <div className="ebody">
                    <div className="evlbl" style={{ color: vc.color }}>{vc.icon} {vc.label}</div>
                    <div className="etitle">{ev.title}</div>
                    <div className="emeta">
                      <span className="edate">{fmtRange(ev.s, ev.e)}</span>
                      <span className="etag" style={{ background: vc.bg, color: vc.color }}>{ev.tag}</span>
                      {ev.free && <span className="etag" style={{ background: '#E8F5E9', color: '#2E7D32' }}>무료</span>}
                    </div>
                  </div>
                  <div className="earr">›</div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Modal Overlay */}
      <div className={`moverlay ${selectedEventId ? 'open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setSelectedEventId(null); }}>
        {activeEvent && activeVC && (
          <div className="modal">
            <div className="mhandle"></div>
            <div className="mvtag" style={{ background: activeVC.bg, color: activeVC.color }}>{activeVC.icon} {activeVC.label}</div>
            <div className="mtitle">{activeEvent.title}</div>
            <div className="mill" dangerouslySetInnerHTML={{ __html: activeVC.svg }}></div>
            <div className="minfo-grid">
              <div className="minfo"><div className="milbl">날짜</div><div className="mival">{fmtRange(activeEvent.s, activeEvent.e)}</div></div>
              <div className="minfo"><div className="milbl">시간</div><div className="mival">{activeEvent.t}</div></div>
              <div className="minfo"><div className="milbl">유형</div><div className="mival">{activeEvent.tag}</div></div>
              <div className="minfo"><div className="milbl">입장료</div><div className="mival" style={{ color: activeEvent.free ? '#2E7D32' : activeVC.color }}>{activeEvent.free ? '무료' : activeEvent.price}</div></div>
            </div>
            <div className="mdesc">{activeEvent.desc}</div>
            <button className="mclose" onClick={() => setSelectedEventId(null)}>닫기</button>
          </div>
        )}
      </div>
    </div>
  );
}