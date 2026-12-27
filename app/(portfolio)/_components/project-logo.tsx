import Image from 'next/image'
import {getProjectLogo} from '@/messages/project-brand'

export function ProjectLogo({id, title}: {id: string; title: string}) {
  const logo = getProjectLogo(id)
  const initials = title.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase()
  return (
    <div className="grid h-11 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-[#11120f] p-2 text-[#f3ede4]">
      {logo
        ? <Image className="block object-contain" src={logo} alt="" width={48} height={30} style={{width: 48, height: 30, objectFit: 'contain'}} />
        : <span className="font-display text-xl leading-none">{initials}</span>}
    </div>
  )
}
