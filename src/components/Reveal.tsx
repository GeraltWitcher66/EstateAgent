import { motion, type HTMLMotionProps } from 'motion/react'

/** محتوا را نخستین بار که به دید می‌رسد، محو و کمی بالا می‌آورد. */
export function Reveal({ delay = 0, y = 18, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    />
  )
}
