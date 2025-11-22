import ImageRender, { ImageRenderProps } from './ImageRender'
import { lightIconsMISC } from '../assets'

interface ImageViewerProps extends Omit<ImageRenderProps, 'name'> {
  name: keyof typeof lightIconsMISC
  width?: string
}

const ImageViewer = ({ name, className, width, ...props }: ImageViewerProps) => {
  return <ImageRender name={name} className={className} width={width} {...props} />
}

export default ImageViewer
