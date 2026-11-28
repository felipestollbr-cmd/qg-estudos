export default function Link({ href, children, ...p }) {
  return <a href={href === '/' ? '#inicio' : '#' + href.replace(/^\//, '')} {...p}>{children}</a>;
}
