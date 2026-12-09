import type { SVGProps } from 'react'

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <path d="M14 1.6 20.3 8 14 14.4 7.7 8 14 1.6Z" fill="#FF6A00" />
      <path d="M6.4 9.3 12.7 15.7 6.4 22.1 0.1 15.7 6.4 9.3Z" fill="#FF3D00" />
      <path d="M21.6 9.3 27.9 15.7 21.6 22.1 15.3 15.7 21.6 9.3Z" fill="#FF9A2E" />
    </svg>
  )
}

export function Globe(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.7 5.7 3.7 9S14.5 18.4 12 21c-2.5-2.6-3.7-5.7-3.7-9S9.5 5.6 12 3Z" />
    </svg>
  )
}

export function Chevron(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m3 4.5 3 3 3-3" />
    </svg>
  )
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  )
}

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 14 14 6M7 6h7v7" />
    </svg>
  )
}

export function Menu(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 8h16M4 16h16" />
    </svg>
  )
}

export function Close(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export const stackMarks = [
  {
    name: 'AWS Bedrock',
    mark: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M10 2.5 17 6.5v7L10 17.5 3 13.5v-7L10 2.5Z" />
        <path d="M10 10v7.5M10 10l7-3.5M10 10 3 6.5" />
      </svg>
    ),
  },
  {
    name: 'AgentCore',
    mark: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <circle cx="10" cy="10" r="3" />
        <circle cx="10" cy="3.5" r="1.5" />
        <circle cx="16" cy="14" r="1.5" />
        <circle cx="4" cy="14" r="1.5" />
        <path d="M10 7V5M12.5 11.5 14.8 13M7.5 11.5 5.2 13" />
      </svg>
    ),
  },
  {
    name: 'LangGraph',
    mark: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <rect x="3" y="4" width="5" height="5" rx="1.2" />
        <rect x="12" y="11" width="5" height="5" rx="1.2" />
        <path d="M8 6.5h4a2 2 0 0 1 2 2V11" />
      </svg>
    ),
  },
  {
    name: 'Python',
    mark: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M6 7V5.5A2.5 2.5 0 0 1 8.5 3h3A2.5 2.5 0 0 1 14 5.5V9H7.5A2.5 2.5 0 0 0 5 11.5v2A2.5 2.5 0 0 0 7.5 16H10" />
        <path d="M14 13v1.5a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 6 14.5V11h6.5A2.5 2.5 0 0 0 15 8.5v-2" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    mark: (
      <svg viewBox="0 0 22 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M4 9h3V6H4v3Zm4 0h3V6H8v3Zm4 0h3V6h-3v3Zm-4-4h3V3H8v2Z" />
        <path d="M2 11h15c1 0 2.5-.6 3-2 .6 1 .5 2.5-.5 3.8C18 15 15 16.5 10.5 16.5 5.5 16.5 2.5 14 2 11Z" />
      </svg>
    ),
  },
]
