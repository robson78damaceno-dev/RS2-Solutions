/**
 * Fundo ambient sutil para páginas internas e seções sem foto.
 */
export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(165deg, #101622 0%, #0c1017 45%, #0e1420 100%)',
        }}
      />
      <div className="bg-grid absolute inset-0 opacity-[0.06]" />
      <div className="bg-orb bg-orb-a absolute -left-[18%] top-[-8%] h-[55vh] w-[55vh] rounded-full" />
      <div className="bg-orb bg-orb-b absolute -right-[12%] top-[35%] h-[45vh] w-[45vh] rounded-full" />
      <div className="bg-orb bg-orb-c absolute bottom-[-8%] left-[28%] h-[40vh] w-[40vh] rounded-full" />
      <div className="bg-noise absolute inset-0 opacity-[0.03]" />
    </div>
  )
}
