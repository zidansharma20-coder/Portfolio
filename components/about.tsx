export function About({ profile }: { profile: any }) {
  const role = profile?.role?.trim() ? profile.role : 'Visualizer / Visual Designer'

  return (
    <section
      id="about"
      className="flex w-full flex-col items-start justify-between gap-[32px] bg-transparent px-[20px] pt-[48px] pb-[24px] text-[#131313] min-[900px]:flex-row min-[900px]:gap-0 min-[900px]:px-[48px] min-[900px]:pt-[90px] min-[900px]:pb-[24px]"
    >
      <p className="m-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-[#131313]">
        /About.
      </p>

      <div className="flex w-full max-w-[750px] flex-col">
        <div className="flex flex-col gap-[20px]">
          <p className="m-0 text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
            I&rsquo;m {profile?.name?.split(' ')[0] || 'Zidan'}, a {role} focused on turning ideas into visuals that communicate, connect and leave an impression.
          </p>
          <p className="m-0 whitespace-pre-wrap text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
            {profile?.aboutText ||
              'My work combines composition, storytelling, design thinking and visual experimentation to create work that feels intentional and memorable.'}
          </p>
        </div>

        <a
          href="#experience"
          className="mt-[24px] flex h-[59px] items-center gap-[12px] self-end rounded-none bg-[#131313] px-[26px] text-[20px] font-medium tracking-[-0.06em] !text-[#FFFFFF]"
        >
          <span>More about me</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
