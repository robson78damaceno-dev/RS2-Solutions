/**
 * Fundo ambient: grafite azulado + orbes de luz.
 */
export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(165deg, #1a2230 0%, #141820 40%, #171d28 70%, #1c2433 100%)',
        }}
      />

      <div className="bg-grid absolute inset-0 opacity-[0.09]" />

      <div className="bg-orb bg-orb-a absolute -left-[18%] top-[-8%] h-[60vh] w-[60vh] rounded-full" />
      <div className="bg-orb bg-orb-b absolute -right-[12%] top-[28%] h-[50vh] w-[50vh] rounded-full" />
      <div className="bg-orb bg-orb-c absolute bottom-[-8%] left-[25%] h-[48vh] w-[48vh] rounded-full" />

      <div className="bg-noise absolute inset-0 opacity-[0.04]" />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 55% at 50% -5%, rgba(59,130,246,0.28), transparent 60%), radial-gradient(ellipse 50% 40% at 85% 70%, rgba(96,165,250,0.12), transparent 55%)',
        }}
      />
    </div>
  )
}
