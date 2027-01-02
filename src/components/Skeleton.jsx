/* Grey outlines in the shape of what is coming. The sweep is one moving layer, so it costs next to nothing. */
const L = ({ w, h = 16 }) => <i style={{ width: w, height: h }} />;
const Cards = ({ n = 3 }) => <div className="grid">{Array.from({ length: n }, (_, i) => <div key={i} className="skcard"><i className="skart" /><L w="35%" h={14} /><L w="70%" h={22} /><L w="95%" /><L w="80%" /></div>)}</div>;
const Head = () => <><L w="min(100%,420px)" h={58} /><L w="min(100%,560px)" h={18} /></>;
const shapes = {
  page: () => <><Head /><Cards /></>,
  skills: () => <><Head /><div className="sktiles">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</div></>,
  text: () => <><Head />{[0, 1, 2].map((k) => <div key={k} className="skrow"><L w="40%" h={24} /><L w="90%" /><L w="76%" /></div>)}</>,
  form: () => <><Head /><div className="skform"><L w="100%" h={50} /><L w="100%" h={50} /><L w="100%" h={50} /><L w="100%" h={150} /><L w="140px" h={48} /></div></>,
  cards: () => <><L w="min(100%,360px)" h={40} /><Cards /></>,
  lines: () => <><L w="min(100%,360px)" h={40} /><L w="min(100%,620px)" /><L w="min(100%,540px)" /><L w="min(100%,580px)" /></>,
  split: () => <div className="skform two"><div><L w="80%" /><L w="60%" h={70} /><L w="70%" h={70} /></div><L w="100%" h={360} /></div>
};
export default function Skeleton({ kind = "page" }) {
  const S = shapes[kind] || shapes.page;
  return <div className={"sk sk-" + kind} role="status" aria-label="Loading"><S /></div>;
}
