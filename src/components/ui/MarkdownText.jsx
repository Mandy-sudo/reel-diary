// MarkdownText.jsx: turns Markdown text into styled HTML for the dark
// site pages (About). Show pages style their own Markdown (see ReviewSection).
// Usage: <MarkdownText>{someMarkdownString}</MarkdownText>

import Markdown from 'react-markdown'

const styles = {
  p: (props) => <p className="mb-5 last:mb-0" {...props} />,
  strong: (props) => <strong className="font-semibold text-gold-light" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  a: (props) => <a className="text-gold underline underline-offset-4 hover:text-gold-light" {...props} />,
  ul: (props) => <ul className="mb-5 list-disc space-y-1 pl-6 marker:text-gold" {...props} />,
  blockquote: (props) => (
    <blockquote className="mb-5 border-l-2 border-gold pl-5 text-xl italic text-cream" {...props} />
  ),
}

export default function MarkdownText({ children }) {
  return (
    <div className="text-lg leading-relaxed text-cream/85">
      <Markdown components={styles}>{children}</Markdown>
    </div>
  )
}
