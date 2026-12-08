import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Stage, Environment, Lightformer } from '@react-three/drei'
import './App.css'

// Меняй информацию здесь. Данные ниже для версии R/T (приблизительные)
const car = {
  name: 'Dodge Challenger',
  trim: 'R/T, 2020, белый',
  description: 'Американский масл-кар с классическим силуэтом и мотором V8.',
}

// Три кнопки: название и строки под ним
const tabs = {
  Инфо: [
    ['Кузов', 'двухдверное купе'],
    ['Привод', 'задний'],
    ['Разгон до 100 км/ч', 'около 5,5 с'],
  ],
  Мотор: [
    ['Двигатель', '5.7 л V8 HEMI'],
    ['Мощность', 'до 375 hp'],
    ['Топливо', 'бензин'],
  ],
  Салон: [
    ['Мест', '5'],
    ['Мультимедиа', 'сенсорный экран 8.4″'],
    ['Багажник', 'около 460 л'],
  ],
}

function Car() {
  const { scene } = useGLTF(import.meta.env.BASE_URL + 'models/car.glb')
  return <primitive object={scene} />
}

function App() {
  const [tab, setTab] = useState('Инфо')

  return (
    <main className="app">
      <div className="viewer">
        <Canvas shadows camera={{ position: [6, 2.5, 6], fov: 35 }}>
          <ambientLight intensity={0.2} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} />
          <Suspense fallback={null}>
            <Environment resolution={256}>
              <Lightformer position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 3, 1]} intensity={2.5} />
              <Lightformer position={[-5, 2, 0]} rotation={[0, Math.PI / 2, 0]} scale={[10, 2, 1]} intensity={2} />
              <Lightformer position={[5, 2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[10, 2, 1]} intensity={1.5} />
            </Environment>
            <Stage environment={null} intensity={0} adjustCamera={1.3} shadows={{ type: 'contact', opacity: 0.8, blur: 2.5 }}>
              <Car />
            </Stage>
          </Suspense>
          <OrbitControls makeDefault enableDamping rotateSpeed={0.6} zoomSpeed={0.8} maxPolarAngle={Math.PI / 2} />
        </Canvas>
      </div>

      <section className="information">
        <h1>{car.name}</h1>
        <p className="trim">{car.trim}</p>
        <p>{car.description}</p>
        <div className="tabs">
          {Object.keys(tabs).map((name) => (
            <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>
              {name}
            </button>
          ))}
        </div>
        <dl>
          {tabs[tab].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  )
}

export default App