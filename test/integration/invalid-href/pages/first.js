import Link from 'next/link'
import { useRouter } from 'next/router'

const invalidLink = 'mailto:idk@idk.com'

export default function Page() {
  const { query, ...router } = useRouter()
  const { method } = query

  return method ? (
    <a
      id="click-me"
      onClick={(e) => {
        e.preventDefault()
        const allowedMethods = ['push', 'replace']; // Whitelist of allowed methods
        if (allowedMethods.includes(method) && typeof router[method] === 'function') {
          router[method](invalidLink)
        } else {
          console.error(`Invalid method: ${method}`);
        }
      }}
    >
      invalid link :o
    </a>
  ) : (
    // this should throw an error on load since prefetch
    // receives the invalid href
    <Link href={invalidLink} id="click-me">
      invalid link :o
    </Link>
  )
}
