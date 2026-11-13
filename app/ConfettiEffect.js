'use client';

import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

export default function ConfettiEffect() {
  // Inicialização preguiçosa evitando recálculo a cada render (rerender-lazy-state-init)
  const [dimensions, setDimensions] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  }));
  const [recycle, setRecycle] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Respeita a preferência de redução de movimento do usuário e economiza CPU/bateria
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsComplete(true);
      return;
    }

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Listener passivo para rolagem sem engasgos (client-passive-event-listeners)
    window.addEventListener('resize', handleResize, { passive: true });

    // Permite que o confete seja lançado no carregamento e pare a geração após 5 segundos
    const timer = setTimeout(() => {
      setRecycle(false);
    }, 5000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  // Quando o confete termina ou se o usuário prefere sem animação, desmonta o canvas do DOM
  // liberando completamente a memória da thread gráfica e encerrando o loop de animação
  if (isComplete || dimensions.width === 0) {
    return null;
  }

  return (
    <Confetti
      width={dimensions.width}
      height={dimensions.height}
      recycle={recycle}
      numberOfPieces={200}
      gravity={0.15}
      onConfettiComplete={() => setIsComplete(true)}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}
