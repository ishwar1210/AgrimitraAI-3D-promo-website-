/** One warm ambient fill and one golden-hour key light that casts the soft shadows. */
export function SceneLighting() {
  return (
    <>
      <ambientLight color="#FFF6E6" intensity={1.85} />
      <directionalLight
        color="#FFF0D2"
        intensity={1.5}
        position={[-2.4, 3.2, 5.5]}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
        shadow-radius={5}
      />
    </>
  )
}
