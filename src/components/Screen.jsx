// Every screen in public/home/screens has a smaller copy, named by width.
const SMALL = { 700: 400, 667: 400, 1200: 700, 640: 300 }

const Screen = ({ src, width, height, alt, sizes, eager = false, square = false, className = '' }) => {
  const small = SMALL[width]
  return (
    <img
      src={src}
      srcSet={small && `${src.replace(`-${width}.`, `-${small}.`)} ${small}w, ${src} ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      className={`${square ? 'block h-auto w-full' : 'screen'} ${className}`}
    />
  )
}

export default Screen
