import RunnerAvatar from './RunnerAvatar.jsx';

export default function PlayerAvatar({ version, playerState, sizeFactor = 1, ...props }) {
  const fallback = (
    <mesh position={[0, 0.74 * sizeFactor, 0]} scale={sizeFactor}>
      <capsuleGeometry args={[0.25, 0.9, 4, 8]} />
      <meshStandardMaterial color="#8fd8ff" />
    </mesh>
  );
  return <RunnerAvatar version={version} flight={playerState} fallback={fallback} scale={sizeFactor} {...props} />;
}
