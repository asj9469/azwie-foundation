// Dr. An's research profiles, shown as round outlined icon buttons.
// Shown beside the LinkedIn button in FounderTeaserSection; size, border and logo scale match it.

function GoogleScholarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M77 0H435A77 77 0 0 1 512 77V435A77 77 0 0 1 435 512H77A77 77 0 0 1 0 435V77A77 77 0 0 1 77 0ZM213 111H393L377 127V151C380 153 382 156 382 160V262C382 268 377 272 370.5 272C364 272 359 268 359 262V160C359 156 361 153 364 151L365 135L320 173C324 186 327 197 327 208C327 240 300 252 287 267C281 276 285 287 295 296C315 313 340 328 340 367V374C337 408 298 432 250 432C195 432 157 411 157 377C157 341 205 312 260 311C249 300 246 287 253 272C208 270 178 244 175 205H106ZM241 152C272 152 294 186 294 215C294 240 283 253 262 253C230 253 207 222 207 190C207 167 219 152 241 152ZM265 325C291 328 313 345 313 366C313 390 290 406 249 406C215 406 195 395 195 374C195 347 230 325 265 325Z" />
    </svg>
  )
}

function ResearchGateIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <mask id="researchgate-cutout">
        <rect width="24" height="24" rx="3.6" fill="white" />
        <path fill="black" transform="translate(3.12 3.12) scale(0.74)" d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.123 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .077.53h-.005a3.334 3.334 0 0 0 .113.438c.245.743.65 1.303 1.214 1.68.565.376 1.256.564 2.075.564.8 0 1.536-.213 2.105-.603.57-.39.94-.916 1.175-1.65.076-.235.135-.558.177-.93a10.9 10.9 0 0 0 .043-1.207v-.82c0-.095-.047-.142-.14-.142h-3.064c-.094 0-.14.047-.14.141v.956c0 .094.046.14.14.14h1.666c.056 0 .084.03.084.086 0 .36 0 .62-.036.865-.038.244-.1.447-.147.606-.108.385-.348.664-.638.876-.29.212-.738.35-1.227.35-.545 0-.901-.15-1.21-.353-.306-.203-.517-.454-.67-.915a3.136 3.136 0 0 1-.147-.762 17.366 17.367 0 0 1-.034-.656c-.01-.26-.014-.572-.014-.939a26.401 26.403 0 0 1 .014-.938 15.821 15.822 0 0 1 .035-.656 3.19 3.19 0 0 1 .148-.76 1.89 1.89 0 0 1 .742-1.01c.344-.244.593-.352 1.137-.352.508 0 .815.096 1.144.303.33.207.528.492.764.925.047.094.111.118.198.07l1.044-.43c.075-.048.09-.115.042-.199a3.549 3.549 0 0 0-.466-.742 3 3 0 0 0-.679-.607 3.313 3.313 0 0 0-.903-.41A4.068 4.068 0 0 0 19.586 0zM8.217 5.836c-1.69 0-3.036.086-4.297.086-1.146 0-2.291 0-3.007-.029v.831l1.088.2c.744.144 1.174.488 1.174 2.264v11.288c0 1.777-.43 2.12-1.174 2.263l-1.088.2v.832c.773-.029 2.12-.086 3.465-.086 1.29 0 2.951.057 3.667.086v-.831l-1.49-.2c-.773-.115-1.174-.487-1.174-2.264v-4.784c.688.057 1.29.057 2.206.057 1.748 3.123 3.41 5.472 4.355 6.56.86 1.032 2.177 1.691 3.839 1.691.487 0 1.003-.086 1.318-.23v-.744c-1.031 0-2.063-.716-2.808-1.518-1.26-1.376-2.95-3.582-4.355-6.074 2.32-.545 4.04-2.722 4.04-4.9 0-3.208-2.492-4.698-5.758-4.698zm-.515 1.29c2.406 0 3.839 1.26 3.839 3.552 0 2.263-1.547 3.782-4.097 3.782-.974 0-1.404-.03-2.063-.086v-7.19c.66-.059 1.547-.059 2.32-.059z" />
      </mask>
      <rect width="24" height="24" mask="url(#researchgate-cutout)" />
    </svg>
  )
}

// Slightly larger than the others because a round logo looks smaller than a square one
function OrcidIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z" />
    </svg>
  )
}

const profiles = [
  {
    name: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=ZMu6bE0AAAAJ&hl=en',
    colors: 'border-[#4285F4] text-[#4285F4] hover:bg-[#4285F4]',
    Icon: GoogleScholarIcon,
  },
  {
    name: 'ResearchGate',
    href: 'https://www.researchgate.net/profile/Jiyoung-An',
    colors: 'border-[#00A98F] text-[#00A98F] hover:bg-[#00A98F]',
    Icon: ResearchGateIcon,
  },
  {
    name: 'ORCID',
    href: 'https://orcid.org/0000-0002-4676-4116',
    colors: 'border-[#7FAA26] text-[#7FAA26] hover:bg-[#7FAA26]',
    Icon: OrcidIcon,
  },
]

export default function ResearchProfileLinks() {
  return (
    <div className="flex items-center gap-3">
      {profiles.map(({ name, href, colors, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} profile`}
          title={name}
          className={`inline-flex items-center justify-center w-[48px] h-[48px] rounded-full border-2 transition-all duration-smooth ease-smooth hover:text-white hover:-translate-y-0.5 hover:shadow-medium ${colors}`}
        >
          <Icon />
        </a>
      ))}
    </div>
  )
}
