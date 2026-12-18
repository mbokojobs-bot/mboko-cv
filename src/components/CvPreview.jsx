import { useEffect, useRef, useState } from 'react'
import CvRenderer from './CvRenderer'

export default function CvPreview({ fullDocument = false, ...props }) {
  const frame = useRef(null)
  const document = useRef(null)
  const [scale, setScale] = useState(0)
  const [height, setHeight] = useState(1123)

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setScale(frame.current.clientWidth / 794)
      if (fullDocument) setHeight(document.current.offsetHeight)
    })
    observer.observe(frame.current)
    if (fullDocument) observer.observe(document.current)
    return () => observer.disconnect()
  }, [fullDocument])

  return (
    <div ref={frame} className="relative aspect-[794/1123] w-full overflow-hidden bg-white"
      style={fullDocument && scale ? { height: height * scale, aspectRatio: 'auto' } : undefined}>
      <div ref={document} className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
        <CvRenderer {...props} />
      </div>
    </div>
  )
}
