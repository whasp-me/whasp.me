import { useState, useRef, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const avatarColors = ["#e8c84a", "#4a9ae8", "#e84a6f", "#4ae8a0", "#e88c4a", "#a04ae8"];

const INITIAL_MESSAGES = {
  1: {
    general: [
      { id: 1, author: "Jake", time: "Mon 9:14 AM", text: "Alright boys, Pebble Beach is officially on the table. Who's in?", reactions: [{ emoji: "🔥", count: 3 }, { emoji: "⛳", count: 4 }] },
      { id: 2, author: "Dre", time: "Mon 9:22 AM", text: "100% in. I've been waiting for this trip for 2 years.", reactions: [] },
      { id: 3, author: "Marcus", time: "Mon 9:45 AM", text: "Same. Can we get the tee times locked this week? I heard weekends book 60+ days out.", reactions: [{ emoji: "👆", count: 2 }] },
      { id: 4, author: "Tyler", time: "Mon 10:01 AM", text: "I called the pro shop — they said to call back Thursday at 7am sharp when the slots open. Someone set an alarm 😂", reactions: [{ emoji: "😂", count: 3 }] },
      { id: 5, author: "You", time: "Mon 10:03 AM", text: "On it. I'll handle it.", reactions: [{ emoji: "💪", count: 4 }] },
    ],
    logistics: [
      { id: 1, author: "Marcus", time: "Tue 8:30 AM", text: "Found an Airbnb that sleeps 8, ocean view, 5 min from the course. $280/night split 6 ways = less than $50/night each.", reactions: [{ emoji: "🤌", count: 5 }] },
      { id: 2, author: "Jake", time: "Tue 8:44 AM", text: "Send the link", reactions: [] },
      { id: 3, author: "Marcus", time: "Tue 8:45 AM", text: "https://airbnb.com/rooms/... — needs to be booked by end of week or we lose it", reactions: [] },
      { id: 4, author: "Dre", time: "Tue 9:10 AM", text: "That place is sick. Book it.", reactions: [{ emoji: "✅", count: 3 }] },
    ],
    "tee-times": [
      { id: 1, author: "You", time: "Thu 7:02 AM", text: "GOT THEM. Saturday 8:20am, Sunday 9:40am. Spyglass on Friday at 10am as warmup.", reactions: [{ emoji: "🎉", count: 5 }, { emoji: "🏌️", count: 3 }] },
      { id: 2, author: "Jake", time: "Thu 7:05 AM", text: "LETS GOOOOO", reactions: [{ emoji: "🔥", count: 4 }] },
      { id: 3, author: "Tyler", time: "Thu 7:08 AM", text: "bro you actually delivered. legend.", reactions: [] },
    ],
  },
  2: {
    general: [
      { id: 1, author: "Cole", time: "Wed 3:00 PM", text: "Draft is 8/24 at my place. 7pm. Don't be late, we're doing the autodraft punishment this year for latecomers 💀", reactions: [{ emoji: "💀", count: 6 }, { emoji: "😂", count: 4 }] },
      { id: 2, author: "Ray", time: "Wed 3:14 PM", text: "What's the punishment", reactions: [] },
      { id: 3, author: "Cole", time: "Wed 3:15 PM", text: "autodraft + can't trade for 4 weeks", reactions: [{ emoji: "😭", count: 5 }] },
      { id: 4, author: "Jordan", time: "Wed 4:00 PM", text: "I will literally cancel my vacation. I'll be there.", reactions: [{ emoji: "😂", count: 7 }] },
    ],
    "draft-order": [
      { id: 1, author: "Sam", time: "Thu 11:00 AM", text: "Can we do a randomized draft order wheel? I hate the manual draw", reactions: [] },
      { id: 2, author: "You", time: "Thu 11:12 AM", text: "Yeah I'll set one up on the TV. Also last place from last year picks last — that's been the rule.", reactions: [{ emoji: "👍", count: 8 }] },
      { id: 3, author: "Luis", time: "Thu 11:30 AM", text: "Last place last year was Kevin. Kevin picks last. Non-negotiable.", reactions: [{ emoji: "😂", count: 6 }] },
      { id: 4, author: "Kevin", time: "Thu 12:01 PM", text: "I hate all of you", reactions: [{ emoji: "😂", count: 10 }] },
    ],
    food: [
      { id: 1, author: "Nate", time: "Fri 2:00 PM", text: "We doing pizza again or switching it up this year?", reactions: [] },
      { id: 2, author: "Brendan", time: "Fri 2:15 PM", text: "Wings. We need wings.", reactions: [{ emoji: "🍗", count: 5 }] },
      { id: 3, author: "Cole", time: "Fri 2:20 PM", text: "Doing a poll on this one", reactions: [] },
    ],
  },
  3: {
    general: [
      { id: 1, author: "Dre", time: "Sat 10:00 AM", text: "Vegas is LOCKED. Jake — this is your last rodeo brother. We're going out right.", reactions: [{ emoji: "🎰", count: 4 }, { emoji: "🔥", count: 5 }] },
      { id: 2, author: "Jake", time: "Sat 10:30 AM", text: "I'm trusting you guys. Don't make me regret it 😅", reactions: [{ emoji: "😂", count: 5 }] },
      { id: 3, author: "Tyler", time: "Sat 10:45 AM", text: "Too late to back out now bro", reactions: [{ emoji: "😂", count: 3 }] },
    ],
    hotel: [
      { id: 1, author: "Sam", time: "Sun 1:00 PM", text: "Aria has a 3-bedroom suite available. $800/night, split 7 ways that's like $115 each for 2 nights = $230 total. Worth it?", reactions: [] },
      { id: 2, author: "Dre", time: "Sun 1:15 PM", text: "It's Jake's bachelor party. We're not staying at a Motel 6. Book it.", reactions: [{ emoji: "💯", count: 6 }] },
      { id: 3, author: "Cole", time: "Sun 1:22 PM", text: "Booked. Everyone Venmo me $230 by Monday.", reactions: [{ emoji: "✅", count: 5 }] },
    ],
    nightlife: [
      { id: 1, author: "You", time: "Mon 9:00 AM", text: "Got us a table at XS on Saturday night. $2k min but split 7 ways it's fine. The host is holding it until Wednesday.", reactions: [{ emoji: "🎉", count: 6 }] },
      { id: 2, author: "Tyler", time: "Mon 9:12 AM", text: "Friday night?", reactions: [] },
      { id: 3, author: "You", time: "Mon 9:14 AM", text: "Working on it. Might do Omnia or just hit the casino floor for poker first.", reactions: [{ emoji: "🃏", count: 3 }] },
      { id: 4, author: "Dre", time: "Mon 9:30 AM", text: "Poker first. Always poker first.", reactions: [{ emoji: "💪", count: 4 }] },
    ],
  },
};

const CHANNELS = {
  1: [
    { key: "general", label: "general", unread: 0 },
    { key: "logistics", label: "logistics", unread: 2 },
    { key: "tee-times", label: "tee-times", unread: 0 },
  ],
  2: [
    { key: "general", label: "general", unread: 1 },
    { key: "draft-order", label: "draft-order", unread: 0 },
    { key: "food", label: "food", unread: 3 },
  ],
  3: [
    { key: "general", label: "general", unread: 0 },
    { key: "hotel", label: "hotel", unread: 0 },
    { key: "nightlife", label: "nightlife", unread: 4 },
  ],
};

const events = [
  { id: 1, type: "golf", title: "Pebble Beach Trip", date: "Mar 15–17", location: "Pebble Beach, CA", attendees: ["Jake", "Marcus", "Dre", "Tyler", "You"], confirmed: 4, total: 6, cost: "$340/person", daysOut: 20, emoji: "⛳", color: "#2d6a4f", tasks: ["Book tee times", "Reserve Airbnb", "Rent cart"], completedTasks: 1 },
  { id: 2, type: "fantasy", title: "Fantasy Draft Night", date: "Aug 24", location: "Marcus's Place", attendees: ["You", "Jake", "Dre", "Tyler", "Cole", "Sam", "Ray", "Kevin", "Luis", "Jordan", "Brendan", "Nate"], confirmed: 10, total: 12, cost: "$100/person", daysOut: 182, emoji: "🏈", color: "#c1440e", tasks: ["Set buy-in", "Pick draft order", "Order food"], completedTasks: 2 },
  { id: 3, type: "bachelor", title: "Jake's Bachelor Party", date: "Apr 4–6", location: "Las Vegas, NV", attendees: ["Dre", "Tyler", "Cole", "Sam", "You"], confirmed: 5, total: 7, cost: "$520/person", daysOut: 40, emoji: "🎰", color: "#7b2d8b", tasks: ["Book hotel", "Reserve table at XS", "Vegas transfer", "Dinner res"], completedTasks: 3 },
];

const eventTypes = [
  { key: "all", label: "All" },
  { key: "golf", label: "⛳ Golf" },
  { key: "fantasy", label: "🏈 Fantasy" },
  { key: "bachelor", label: "🎰 Bachelor" },
  { key: "concert", label: "🎤 Concert" },
  { key: "tailgate", label: "🏟 Tailgate" },
];

const polls = [
  { question: "What weekend works for the golf trip?", votes: 5, options: ["Mar 15", "Mar 22", "Apr 5"] },
  { question: "Flight or drive to Vegas?", votes: 4, options: ["Flight", "Drive", "Whoever's cheapest"] },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    ::-webkit-scrollbar { display: none; }
    body { background: #0a0a0a; }
    .tab-btn { border: none; cursor: pointer; background: transparent; }
    .ev-card { cursor: pointer; transition: transform 0.15s; }
    .ev-card:active { transform: scale(0.98); }
    .fchip { border: 1.5px solid #333; background: transparent; color: #888; padding: 6px 14px; border-radius: 20px; font-family: 'Barlow Condensed', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.15s; letter-spacing: 0.5px; white-space: nowrap; }
    .fchip.on { background: #e8c84a; border-color: #e8c84a; color: #0a0a0a; }
    .av { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #0a0a0a; margin-left: -8px; border: 2px solid #0a0a0a; }
    @keyframes su { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    .su { animation: su 0.3s ease forwards; }
    @keyframes pu { 0%,100%{opacity:1} 50%{opacity:0.5} }
    .pu { animation: pu 1.5s infinite; }
    @keyframes sIR { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
    .sIR { animation: sIR 0.2s ease forwards; }
    .ch-row { display:flex; align-items:center; gap:8px; padding:8px 12px; border-radius:8px; cursor:pointer; transition:background 0.12s; }
    .ch-row:hover { background:rgba(255,255,255,0.06); }
    .ch-row.on { background:rgba(255,255,255,0.1); }
    .minput { background:#1e1e1e; border:1.5px solid #2e2e2e; border-radius:12px; padding:10px 14px; color:#f0ede6; font-family:'Barlow',sans-serif; font-size:15px; width:100%; outline:none; transition:border-color 0.15s; resize:none; line-height:1.4; min-height:42px; max-height:120px; }
    .minput:focus { border-color:#444; }
    .rxbtn { background:#1e1e1e; border:1px solid #2e2e2e; border-radius:20px; padding:3px 9px; font-size:13px; cursor:pointer; font-family:'Barlow',sans-serif; color:#ccc; transition:background 0.12s; }
    .rxbtn:hover { background:#2a2a2a; }
    .emj { background:none; border:none; font-size:20px; cursor:pointer; padding:4px; border-radius:6px; transition:background 0.1s; }
    .emj:hover { background:#2a2a2a; }
    .sndbtn { background:#e8c84a; border:none; border-radius:10px; width:38px; height:38px; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0; transition:transform 0.12s, opacity 0.15s; }
    .sndbtn:active { transform:scale(0.88); }
    .dtab { background:transparent; border:none; padding:10px 0; font-family:'Barlow Condensed',sans-serif; font-size:17px; font-weight:700; cursor:pointer; letter-spacing:0.5px; transition:color 0.15s; }
  `}</style>
);

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function SquadApp() {
  const [tab, setTab] = useState("home");
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState(null);
  const [newEv, setNewEv] = useState(false);
  const [msgs, setMsgs] = useState(INITIAL_MESSAGES);

  const updateMsgs = (evId, ch, newList) =>
    setMsgs(p => ({ ...p, [evId]: { ...p[evId], [ch]: newList } }));

  const filtered = filter === "all" ? events : events.filter(e => e.type === filter);

  if (sel) {
    return <EventDetail event={sel} messages={msgs[sel.id] || {}} channels={CHANNELS[sel.id] || []} onBack={() => setSel(null)} onUpdateMsgs={updateMsgs} />;
  }

  return (
    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", background: "#0a0a0a", minHeight: "100vh", maxWidth: 430, margin: "0 auto", color: "#f0ede6", overflowX: "hidden" }}>
      <G />
      {/* Header */}
      <div style={{ padding: "52px 20px 16px", background: "linear-gradient(180deg,#111 0%,transparent 100%)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, color: "#888", fontFamily: "'Barlow',sans-serif", letterSpacing: 2, textTransform: "uppercase" }}>Welcome back</div>
            <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: 1, lineHeight: 1 }}>WHASP.ME</div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#e8c84a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 900, color: "#0a0a0a" }}>Y</div>
            <div className="pu" style={{ position: "absolute", top: 0, right: 0, width: 12, height: 12, background: "#4ae8a0", borderRadius: "50%", border: "2px solid #0a0a0a" }} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          {[["3", "Active Events"], ["$960", "Committed"], ["23", "Friends in"]].map(([v, l]) => (
            <div key={l} style={{ flex: 1, background: "#141414", borderRadius: 12, padding: "12px 10px", border: "1px solid #222" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#e8c84a" }}>{v}</div>
              <div style={{ fontSize: 12, color: "#666", fontFamily: "'Barlow',sans-serif", lineHeight: 1.2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "0 20px", paddingBottom: 100 }}>
        {tab === "home" && <>
          {/* Polls */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: "#888", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "'Barlow',sans-serif" }}>🗳 Open Votes</div>
            {polls.map((p, i) => (
              <div key={i} style={{ background: "#141414", border: "1px solid #222", borderRadius: 14, padding: 14, marginBottom: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 10, lineHeight: 1.2 }}>{p.question}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.options.map((o, j) => (
                    <div key={j} style={{ background: j === 0 ? "#e8c84a" : "#1e1e1e", color: j === 0 ? "#0a0a0a" : "#aaa", borderRadius: 8, padding: "6px 14px", fontSize: 14, fontFamily: "'Barlow',sans-serif", fontWeight: 600 }}>{o}</div>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: "#555", marginTop: 8, fontFamily: "'Barlow',sans-serif" }}>{p.votes} votes · Tap to vote</div>
              </div>
            ))}
          </div>
          {/* Filters */}
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12, marginBottom: 16 }}>
            {eventTypes.map(t => (
              <button key={t.key} className={`fchip ${filter === t.key ? "on" : ""}`} onClick={() => setFilter(t.key)}>{t.label}</button>
            ))}
          </div>
          {/* Event Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {filtered.map((ev, i) => (
              <div key={ev.id} className="ev-card su" style={{ animationDelay: `${i * 0.07}s`, opacity: 0 }} onClick={() => setSel(ev)}>
                <EvCard ev={ev} totalUnread={(CHANNELS[ev.id] || []).reduce((s, c) => s + c.unread, 0)} />
              </div>
            ))}
          </div>
        </>}
        {tab === "calendar" && <CalView />}
        {tab === "expenses" && <ExpView />}
        {tab === "squad" && <SqdView />}
      </div>

      {/* FAB */}
      <button onClick={() => setNewEv(true)} style={{ position: "fixed", bottom: 90, right: 20, width: 56, height: 56, background: "#e8c84a", borderRadius: 28, border: "none", fontSize: 26, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(232,200,74,0.4)", zIndex: 50 }}>+</button>

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#0d0d0d", borderTop: "1px solid #1e1e1e", display: "flex", padding: "10px 0 24px" }}>
        {[["home", "⚡", "Events"], ["calendar", "📅", "Calendar"], ["expenses", "💰", "Money"], ["squad", "👥", "Squad"]].map(([k, ic, lb]) => (
          <button key={k} className="tab-btn" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }} onClick={() => setTab(k)}>
            <div style={{ fontSize: 22 }}>{ic}</div>
            <div style={{ fontSize: 11, color: tab === k ? "#e8c84a" : "#555", fontFamily: "'Barlow',sans-serif", fontWeight: 600, letterSpacing: 0.5 }}>{lb}</div>
            {tab === k && <div style={{ width: 20, height: 2, background: "#e8c84a", borderRadius: 2, marginTop: 1 }} />}
          </button>
        ))}
      </div>

      {newEv && <NewEvSheet onClose={() => setNewEv(false)} />}
    </div>
  );
}

// ─── EVENT CARD ──────────────────────────────────────────────────────────────

function EvCard({ ev, totalUnread }) {
  const prog = ev.completedTasks / ev.tasks.length;
  return (
    <div style={{ background: "#111", borderRadius: 18, overflow: "hidden", border: "1px solid #1e1e1e" }}>
      <div style={{ height: 4, background: ev.color }} />
      <div style={{ padding: "16px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 22 }}>{ev.emoji}</span>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: 0.5, lineHeight: 1 }}>{ev.title}</span>
                {totalUnread > 0 && <span style={{ background: "#e8c84a", color: "#0a0a0a", borderRadius: 10, padding: "1px 7px", fontSize: 12, fontWeight: 800, fontFamily: "'Barlow',sans-serif" }}>{totalUnread}</span>}
              </div>
              <div style={{ fontSize: 13, color: "#888", fontFamily: "'Barlow',sans-serif" }}>{ev.date} · {ev.location}</div>
            </div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#e8c84a" }}>{ev.cost}</div>
            <div style={{ fontSize: 12, color: "#666", fontFamily: "'Barlow',sans-serif" }}>T-{ev.daysOut}d</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ display: "flex", marginLeft: 8 }}>
            {ev.attendees.slice(0, 5).map((n, i) => <div key={i} className="av" style={{ background: avatarColors[i % avatarColors.length] }}>{n[0]}</div>)}
            {ev.attendees.length > 5 && <div className="av" style={{ background: "#222", color: "#888", fontSize: 11 }}>+{ev.attendees.length - 5}</div>}
          </div>
          <div style={{ fontFamily: "'Barlow',sans-serif", fontSize: 13, color: "#666" }}>
            <span style={{ color: ev.confirmed === ev.total ? "#4ae8a0" : "#e8c84a", fontWeight: 700 }}>{ev.confirmed}</span>/{ev.total} confirmed
          </div>
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <div style={{ fontSize: 12, color: "#666", fontFamily: "'Barlow',sans-serif", letterSpacing: 1, textTransform: "uppercase" }}>Planning</div>
            <div style={{ fontSize: 12, color: "#888", fontFamily: "'Barlow',sans-serif" }}>{ev.completedTasks}/{ev.tasks.length} tasks</div>
          </div>
          <div style={{ height: 4, background: "#1e1e1e", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${prog * 100}%`, background: ev.color, borderRadius: 4 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── EVENT DETAIL ─────────────────────────────────────────────────────────────

function EventDetail({ event, messages, channels, onBack, onUpdateMsgs }) {
  const [dtab, setDtab] = useState("overview");
  const [checked, setChecked] = useState([0]);
  const [activeCh, setActiveCh] = useState(channels[0]?.key || "general");

  const toggleTask = i => setChecked(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i]);
  const totalUnread = channels.reduce((s, c) => s + c.unread, 0);
  const curMsgs = messages[activeCh] || [];

  return (
    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", background: "#0a0a0a", minHeight: "100vh", maxWidth: 430, margin: "0 auto", color: "#f0ede6", display: "flex", flexDirection: "column" }}>
      <G />
      {/* Hero */}
      <div style={{ background: event.color, padding: "52px 20px 20px", flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", borderRadius: 20, padding: "6px 14px", fontSize: 14, cursor: "pointer", fontFamily: "'Barlow',sans-serif", marginBottom: 16 }}>← Back</button>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: 40 }}>{event.emoji}</div>
            <div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.05, marginTop: 4 }}>{event.title}</div>
            <div style={{ fontSize: 15, opacity: 0.8, fontFamily: "'Barlow',sans-serif", marginTop: 2 }}>{event.date} · {event.location}</div>
          </div>
          {totalUnread > 0 && (
            <div style={{ background: "rgba(0,0,0,0.35)", borderRadius: 20, padding: "6px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 900 }}>{totalUnread}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontFamily: "'Barlow',sans-serif" }}>new msgs</div>
            </div>
          )}
        </div>
        {/* Tab pill */}
        <div style={{ display: "flex", gap: 4, marginTop: 18, background: "rgba(0,0,0,0.22)", borderRadius: 12, padding: 4 }}>
          {[["overview", "📋 Overview"], ["chat", "💬 Chat"]].map(([k, lb]) => (
            <button key={k} className="dtab" style={{ flex: 1, borderRadius: 9, background: dtab === k ? "rgba(255,255,255,0.18)" : "transparent", color: dtab === k ? "#fff" : "rgba(255,255,255,0.55)", fontSize: 16 }} onClick={() => setDtab(k)}>{lb}</button>
          ))}
        </div>
      </div>

      {dtab === "overview" ? (
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 20px 40px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
            {[["💰", event.cost, "Per person"], ["📅", `T-${event.daysOut}`, "Days out"], ["✅", `${event.confirmed}/${event.total}`, "Confirmed"]].map(([ic, v, l]) => (
              <div key={l} style={{ flex: 1, background: "#141414", border: "1px solid #222", borderRadius: 14, padding: "14px 10px", textAlign: "center" }}>
                <div style={{ fontSize: 20 }}>{ic}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#e8c84a" }}>{v}</div>
                <div style={{ fontSize: 11, color: "#666", fontFamily: "'Barlow',sans-serif" }}>{l}</div>
              </div>
            ))}
          </div>
          {/* Squad */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: "#888", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Barlow',sans-serif", marginBottom: 14 }}>The Squad</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {event.attendees.map((n, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "#141414", border: "1px solid #222", borderRadius: 20, padding: "6px 12px" }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: avatarColors[i % avatarColors.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#0a0a0a" }}>{n[0]}</div>
                  <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 14 }}>{n}</span>
                  {i < event.confirmed && <span style={{ fontSize: 12, color: "#4ae8a0" }}>✓</span>}
                </div>
              ))}
            </div>
          </div>
          {/* Tasks */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: "#888", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Barlow',sans-serif", marginBottom: 14 }}>To-Do List</div>
            {event.tasks.map((t, i) => (
              <div key={i} onClick={() => toggleTask(i)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid #1a1a1a", cursor: "pointer" }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${checked.includes(i) ? event.color : "#333"}`, background: checked.includes(i) ? event.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>{checked.includes(i) ? "✓" : ""}</div>
                <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 16, textDecoration: checked.includes(i) ? "line-through" : "none", color: checked.includes(i) ? "#555" : "#f0ede6" }}>{t}</span>
              </div>
            ))}
            <div style={{ marginTop: 16, background: "#141414", border: "1px dashed #333", borderRadius: 12, padding: 14, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, border: "2px dashed #555", display: "flex", alignItems: "center", justifyContent: "center", color: "#555", fontSize: 16 }}>+</div>
              <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 15, color: "#666" }}>Add a task...</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ flex: 1, background: event.color, border: "none", borderRadius: 14, padding: 16, fontSize: 18, fontWeight: 800, color: "#0a0a0a", cursor: "pointer" }}>Invite Friends</button>
            <button style={{ flex: 1, background: "#141414", border: "1px solid #333", borderRadius: 14, padding: 16, fontSize: 18, fontWeight: 700, color: "#f0ede6", cursor: "pointer" }}>Share</button>
          </div>
        </div>
      ) : (
        <ChatView
          event={event}
          channels={channels}
          activeCh={activeCh}
          setActiveCh={setActiveCh}
          messages={curMsgs}
          onSend={text => {
            const nm = { id: Date.now(), author: "You", time: "Now", text, reactions: [] };
            onUpdateMsgs(event.id, activeCh, [...curMsgs, nm]);
          }}
          onReact={(msgId, emoji) => {
            const upd = curMsgs.map(m => {
              if (m.id !== msgId) return m;
              const ex = m.reactions.find(r => r.emoji === emoji);
              if (ex) return { ...m, reactions: m.reactions.map(r => r.emoji === emoji ? { ...r, count: r.count - 1 } : r).filter(r => r.count > 0) };
              return { ...m, reactions: [...m.reactions, { emoji, count: 1 }] };
            });
            onUpdateMsgs(event.id, activeCh, upd);
          }}
        />
      )}
    </div>
  );
}

// ─── CHAT VIEW ────────────────────────────────────────────────────────────────

function ChatView({ event, channels, activeCh, setActiveCh, messages, onSend, onReact }) {
  const [input, setInput] = useState("");
  const [emojiFor, setEmojiFor] = useState(null);
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [sidebar, setSidebar] = useState(false);
  const endRef = useRef(null);
  const quickEmojis = ["🔥", "😂", "💯", "👍", "⛳", "🎉", "💀", "🎰", "💪", "🏈", "🍗", "🃏"];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, activeCh]);

  const send = () => {
    const t = input.trim();
    if (!t) return;
    onSend(t);
    setInput("");
    setShowEmojiBar(false);
  };

  const chObj = channels.find(c => c.key === activeCh);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, position: "relative" }}>

      {/* Sidebar overlay */}
      {sidebar && (
        <div style={{ position: "absolute", inset: 0, zIndex: 30, display: "flex" }} onClick={() => setSidebar(false)}>
          <div style={{ width: 265, background: "#0f0f0f", borderRight: "1px solid #222", padding: "20px 0", height: "100%", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
            {/* Event header */}
            <div style={{ padding: "0 16px 18px", borderBottom: "1px solid #1e1e1e" }}>
              <div style={{ fontSize: 22, fontWeight: 900 }}>{event.emoji} {event.title}</div>
              <div style={{ fontFamily: "'Barlow',sans-serif", fontSize: 12, color: "#666", marginTop: 2 }}>{event.attendees.length} members</div>
            </div>
            {/* Channels */}
            <div style={{ padding: "14px 16px 8px" }}>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Barlow',sans-serif", marginBottom: 8 }}>Channels</div>
              {channels.map(ch => (
                <div key={ch.key} className={`ch-row ${activeCh === ch.key ? "on" : ""}`} onClick={() => { setActiveCh(ch.key); setSidebar(false); }}>
                  <span style={{ color: "#555", fontSize: 16, fontWeight: 800, fontFamily: "'Barlow',sans-serif" }}>#</span>
                  <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 15, flex: 1, color: activeCh === ch.key ? "#f0ede6" : "#999" }}>{ch.label}</span>
                  {ch.unread > 0 && <span style={{ background: "#e8c84a", color: "#0a0a0a", borderRadius: 10, padding: "1px 7px", fontSize: 11, fontWeight: 800, fontFamily: "'Barlow',sans-serif" }}>{ch.unread}</span>}
                </div>
              ))}
              <div className="ch-row" style={{ opacity: 0.4, marginTop: 6 }}>
                <span style={{ color: "#666", fontSize: 17 }}>+</span>
                <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 14, color: "#666" }}>Add channel</span>
              </div>
            </div>
            {/* Members */}
            <div style={{ padding: "14px 16px 8px", borderTop: "1px solid #1e1e1e", marginTop: 8 }}>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Barlow',sans-serif", marginBottom: 8 }}>Members</div>
              {event.attendees.map((n, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 12px", borderRadius: 8 }}>
                  <div style={{ position: "relative" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: avatarColors[i % avatarColors.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#0a0a0a" }}>{n[0]}</div>
                    <div style={{ position: "absolute", bottom: 0, right: 0, width: 8, height: 8, background: i % 2 === 0 ? "#4ae8a0" : "#333", borderRadius: "50%", border: "1.5px solid #0f0f0f" }} />
                  </div>
                  <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 14, color: "#ccc" }}>{n}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, background: "rgba(0,0,0,0.55)" }} />
        </div>
      )}

      {/* Chat header bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderBottom: "1px solid #1e1e1e", background: "#0e0e0e", flexShrink: 0 }}>
        <button onClick={() => setSidebar(true)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#777", padding: 4, borderRadius: 6 }}>☰</button>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
          <span style={{ color: "#555", fontSize: 20, fontWeight: 900, fontFamily: "'Barlow',sans-serif" }}>#</span>
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: 0.3 }}>{chObj?.label || activeCh}</span>
        </div>
        {/* Mini avatars */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ display: "flex" }}>
            {event.attendees.slice(0, 3).map((n, i) => (
              <div key={i} style={{ width: 24, height: 24, borderRadius: "50%", background: avatarColors[i % avatarColors.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#0a0a0a", marginLeft: i > 0 ? -7 : 0, border: "1.5px solid #0e0e0e" }}>{n[0]}</div>
            ))}
          </div>
          <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 12, color: "#555" }}>{event.attendees.length}</span>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 0 8px" }}>
        {/* Date divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "0 16px 18px" }}>
          <div style={{ flex: 1, height: 1, background: "#1e1e1e" }} />
          <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 12, color: "#555", whiteSpace: "nowrap" }}>This week</span>
          <div style={{ flex: 1, height: 1, background: "#1e1e1e" }} />
        </div>

        {messages.map((msg, idx) => {
          const isMe = msg.author === "You";
          const prev = messages[idx - 1];
          const same = prev && prev.author === msg.author;
          const aIdx = event.attendees.indexOf(msg.author);
          const color = isMe ? "#e8c84a" : avatarColors[Math.max(0, aIdx) % avatarColors.length];

          return (
            <div key={msg.id} className={idx === messages.length - 1 ? "sIR" : ""} style={{ padding: same ? "1px 16px" : "10px 16px 2px" }}>
              {!same && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5 }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#0a0a0a", flexShrink: 0 }}>{msg.author[0]}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontWeight: 800, fontSize: 16, color: isMe ? "#e8c84a" : "#f0ede6" }}>{msg.author}</span>
                    <span style={{ fontFamily: "'Barlow',sans-serif", fontSize: 11, color: "#555" }}>{msg.time}</span>
                  </div>
                </div>
              )}
              <div style={{ paddingLeft: 44 }}>
                <div
                  onDoubleClick={() => setEmojiFor(emojiFor === msg.id ? null : msg.id)}
                  style={{ fontFamily: "'Barlow',sans-serif", fontSize: 15, lineHeight: 1.5, color: "#d8d5cf", wordBreak: "break-word", cursor: "default" }}
                >
                  {msg.text}
                </div>
                {/* Reactions row */}
                {(msg.reactions.length > 0 || emojiFor === msg.id) && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 6 }}>
                    {msg.reactions.map((r, ri) => (
                      <button key={ri} className="rxbtn" onClick={() => onReact(msg.id, r.emoji)}>
                        {r.emoji} <span style={{ marginLeft: 3 }}>{r.count}</span>
                      </button>
                    ))}
                    <button className="rxbtn" style={{ opacity: 0.45 }} onClick={() => setEmojiFor(emojiFor === msg.id ? null : msg.id)}>+</button>
                  </div>
                )}
                {/* Inline emoji picker */}
                {emojiFor === msg.id && (
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap", background: "#1a1a1a", border: "1px solid #2e2e2e", borderRadius: 14, padding: "8px 10px", marginTop: 8, width: "fit-content", maxWidth: 260 }}>
                    {quickEmojis.map(em => (
                      <button key={em} className="emj" onClick={() => { onReact(msg.id, em); setEmojiFor(null); }}>{em}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Emoji quick bar */}
      {showEmojiBar && (
        <div style={{ display: "flex", gap: 6, padding: "8px 14px", overflowX: "auto", background: "#0e0e0e", borderTop: "1px solid #1e1e1e", flexShrink: 0 }}>
          {quickEmojis.map(em => (
            <button key={em} className="emj" onClick={() => setInput(t => t + em)}>{em}</button>
          ))}
        </div>
      )}

      {/* Input bar */}
      <div style={{ padding: "10px 12px 22px", background: "#0a0a0a", borderTop: "1px solid #1a1a1a", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
          <button className="emj" style={{ fontSize: 22, flexShrink: 0, marginBottom: 2 }} onClick={() => setShowEmojiBar(s => !s)}>😄</button>
          <textarea
            className="minput"
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={`Message #${chObj?.label || activeCh}`}
          />
          <button className="sndbtn" onClick={send} style={{ opacity: input.trim() ? 1 : 0.35, marginBottom: 2 }}>↑</button>
        </div>
        {/* Channel switcher chips */}
        <div style={{ display: "flex", gap: 6, marginTop: 10, overflowX: "auto" }}>
          {channels.map(ch => (
            <button key={ch.key} onClick={() => setActiveCh(ch.key)} style={{ background: activeCh === ch.key ? event.color : "#181818", border: `1px solid ${activeCh === ch.key ? event.color : "#2a2a2a"}`, borderRadius: 20, padding: "4px 12px", fontFamily: "'Barlow',sans-serif", fontSize: 13, fontWeight: 600, color: activeCh === ch.key ? "#0a0a0a" : "#777", cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
              <span style={{ fontSize: 11, opacity: 0.6 }}>#</span>{ch.label}
              {ch.unread > 0 && activeCh !== ch.key && <span style={{ background: "#e8c84a", color: "#0a0a0a", borderRadius: 8, padding: "0 5px", fontSize: 10, fontWeight: 800 }}>{ch.unread}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── OTHER VIEWS ──────────────────────────────────────────────────────────────

function CalView() {
  const days = ["S","M","T","W","T","F","S"];
  const dates = Array.from({length:31},(_,i)=>i+1);
  const evDates = [15,16,17,24,4,5,6];
  return (
    <div>
      <div style={{fontSize:28,fontWeight:900,marginBottom:20}}>MARCH 2025</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:24}}>
        {days.map(d=><div key={d} style={{textAlign:"center",fontSize:12,color:"#666",fontFamily:"'Barlow',sans-serif",padding:"6px 0"}}>{d}</div>)}
        {Array(6).fill(null).map((_,i)=><div key={"e"+i}/>)}
        {dates.map(d=><div key={d} style={{aspectRatio:1,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:8,background:evDates.includes(d)?"#e8c84a":"transparent",color:evDates.includes(d)?"#0a0a0a":"#f0ede6",fontWeight:evDates.includes(d)?800:400,fontSize:15,cursor:"pointer",fontFamily:"'Barlow',sans-serif"}}>{d}</div>)}
      </div>
      <div style={{fontSize:13,color:"#888",letterSpacing:2,textTransform:"uppercase",fontFamily:"'Barlow',sans-serif",marginBottom:14}}>Upcoming</div>
      {events.map(e=>(
        <div key={e.id} style={{display:"flex",gap:14,alignItems:"center",padding:"12px 0",borderBottom:"1px solid #1a1a1a"}}>
          <div style={{width:4,height:40,background:e.color,borderRadius:4,flexShrink:0}}/>
          <div><div style={{fontWeight:800,fontSize:17}}>{e.title}</div><div style={{fontFamily:"'Barlow',sans-serif",fontSize:13,color:"#888"}}>{e.date} · {e.location}</div></div>
          <div style={{marginLeft:"auto",fontSize:22}}>{e.emoji}</div>
        </div>
      ))}
    </div>
  );
}

function ExpView() {
  const exp=[{name:"Jake",event:"Golf Trip",amount:340,paid:true},{name:"Marcus",event:"Golf Trip",amount:340,paid:false},{name:"You",event:"Bachelor Party",amount:520,paid:true},{name:"Dre",event:"Fantasy Draft",amount:100,paid:true},{name:"Cole",event:"Bachelor Party",amount:520,paid:false}];
  return (
    <div>
      <div style={{fontSize:28,fontWeight:900,marginBottom:6}}>MONEY</div>
      <div style={{fontFamily:"'Barlow',sans-serif",color:"#888",fontSize:14,marginBottom:20}}>Track who owes what</div>
      <div style={{display:"flex",gap:10,marginBottom:24}}>
        <div style={{flex:1,background:"#141414",border:"1px solid #2d6a4f",borderRadius:14,padding:16}}><div style={{fontSize:13,color:"#888",fontFamily:"'Barlow',sans-serif"}}>You're owed</div><div style={{fontSize:32,fontWeight:900,color:"#4ae8a0"}}>$860</div></div>
        <div style={{flex:1,background:"#141414",border:"1px solid #c1440e",borderRadius:14,padding:16}}><div style={{fontSize:13,color:"#888",fontFamily:"'Barlow',sans-serif"}}>You owe</div><div style={{fontSize:32,fontWeight:900,color:"#e84a6f"}}>$0</div></div>
      </div>
      <div style={{fontSize:13,color:"#888",letterSpacing:2,textTransform:"uppercase",fontFamily:"'Barlow',sans-serif",marginBottom:14}}>Breakdown</div>
      {exp.map((e,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 0",borderBottom:"1px solid #1a1a1a"}}>
          <div style={{display:"flex",gap:12,alignItems:"center"}}>
            <div style={{width:38,height:38,borderRadius:"50%",background:e.paid?"#1a2e1a":"#2e1a1a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:e.paid?"#4ae8a0":"#e84a6f"}}>{e.name[0]}</div>
            <div><div style={{fontWeight:700,fontSize:17}}>{e.name}</div><div style={{fontFamily:"'Barlow',sans-serif",fontSize:12,color:"#666"}}>{e.event}</div></div>
          </div>
          <div style={{textAlign:"right"}}><div style={{fontWeight:800,fontSize:18}}>${e.amount}</div><div style={{fontFamily:"'Barlow',sans-serif",fontSize:12,color:e.paid?"#4ae8a0":"#e84a6f",fontWeight:600}}>{e.paid?"✓ Paid":"Pending"}</div></div>
        </div>
      ))}
    </div>
  );
}

function SqdView() {
  const members=[{name:"Jake",events:3,status:"online"},{name:"Marcus",events:2,status:"offline"},{name:"Dre",events:3,status:"online"},{name:"Tyler",events:2,status:"offline"},{name:"Cole",events:2,status:"online"},{name:"Sam",events:1,status:"offline"}];
  return (
    <div>
      <div style={{fontSize:28,fontWeight:900,marginBottom:6}}>THE SQUAD</div>
      <div style={{fontFamily:"'Barlow',sans-serif",color:"#888",fontSize:14,marginBottom:20}}>6 bros · 3 active events</div>
      <button style={{width:"100%",background:"#141414",border:"1.5px dashed #444",borderRadius:14,padding:16,fontSize:18,fontWeight:700,color:"#888",cursor:"pointer",marginBottom:20}}>+ Invite to Squad</button>
      {members.map((m,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 0",borderBottom:"1px solid #1a1a1a"}}>
          <div style={{position:"relative"}}>
            <div style={{width:46,height:46,borderRadius:"50%",background:avatarColors[i%avatarColors.length],display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#0a0a0a"}}>{m.name[0]}</div>
            <div style={{position:"absolute",bottom:1,right:1,width:11,height:11,borderRadius:"50%",background:m.status==="online"?"#4ae8a0":"#333",border:"2px solid #0a0a0a"}}/>
          </div>
          <div><div style={{fontWeight:800,fontSize:18}}>{m.name}</div><div style={{fontFamily:"'Barlow',sans-serif",fontSize:13,color:"#888"}}>{m.events} events together</div></div>
          <div style={{marginLeft:"auto"}}><button style={{background:"#141414",border:"1px solid #333",borderRadius:20,padding:"6px 14px",color:"#f0ede6",fontSize:13,cursor:"pointer",fontFamily:"'Barlow',sans-serif"}}>Invite</button></div>
        </div>
      ))}
    </div>
  );
}

function NewEvSheet({ onClose }) {
  const types=["⛳ Golf Trip","🏈 Fantasy Draft","🎰 Bachelor Party","🎤 Concert","🏟 Tailgate","🎳 Bowling Night","🏀 Watch Party","🎿 Ski Trip"];
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:100,display:"flex",alignItems:"flex-end",maxWidth:430,margin:"0 auto"}}>
      <div style={{background:"#111",borderRadius:"24px 24px 0 0",padding:"24px 20px 48px",width:"100%",border:"1px solid #222"}}>
        <div style={{width:40,height:4,background:"#333",borderRadius:4,margin:"0 auto 24px"}}/>
        <div style={{fontSize:28,fontWeight:900,marginBottom:20}}>NEW EVENT</div>
        <div style={{fontSize:13,color:"#888",letterSpacing:2,textTransform:"uppercase",fontFamily:"'Barlow',sans-serif",marginBottom:14}}>Pick a type</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
          {types.map(t=><button key={t} onClick={onClose} style={{background:"#1a1a1a",border:"1.5px solid #2a2a2a",borderRadius:12,padding:"14px 10px",fontSize:16,fontWeight:700,color:"#f0ede6",cursor:"pointer",fontFamily:"'Barlow Condensed',sans-serif",textAlign:"left"}}>{t}</button>)}
        </div>
        <button onClick={onClose} style={{width:"100%",background:"#1a1a1a",border:"1px solid #333",borderRadius:14,padding:16,fontSize:17,fontWeight:700,color:"#888",cursor:"pointer"}}>Cancel</button>
      </div>
    </div>
  );
}
