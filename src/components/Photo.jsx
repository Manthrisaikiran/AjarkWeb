export default function Photo({ src }) {
  return (
    <span className="pw">
      <img src={src} alt="" loading="lazy" />
    </span>
  );
}
