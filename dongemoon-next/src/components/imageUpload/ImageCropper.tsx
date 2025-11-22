/* eslint-disable @typescript-eslint/no-explicit-any */
import { uploadUserProfile } from '@/services'
import React, { useCallback, useState } from 'react'
import Cropper from 'react-easy-crop'
import { Slider } from '../slider'
import { canvasPreview } from './canvasPreview'
import { MiscModal } from '@/common'

interface ImageCropperProps {
  setInnerProfile: (path: string) => void
  onChange: (value: string) => void
  onCancel: () => void
}

export default function ImageCropper({ onChange, onCancel, setInnerProfile }: ImageCropperProps) {
  const [imgSrc, setImgSrc] = useState<string>('')
  const [customImgModal, setCustomImgModal] = useState<boolean>(false)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)

  const handleChange = (value: number) => {
    setZoom(value as number)
  }

  const onCropComplete = useCallback((_: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  function onSelectFile(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader()
      reader.addEventListener('load', () => {
        setImgSrc(reader?.result?.toString() || '')
        setCustomImgModal(true)
      })
      reader.readAsDataURL(e.target.files[0])
    }
  }

  const uploadCropped = async () => {
    if (croppedAreaPixels && imgSrc) {
      const croppedImage = await canvasPreview(imgSrc, croppedAreaPixels, zoom)
      const { status, data } = await uploadUserProfile(croppedImage, 'user-profile')
      if (status === 200) {
        onChange(data?.id)
        setInnerProfile(data?.path)
        setCustomImgModal(false)
        onCancel()
      }
    }
  }

  return (
    <>
      <input
        id='select-profile-image'
        type='file'
        accept='image/*'
        onChange={onSelectFile}
        className='hidden'
      />

      {customImgModal && (
        <MiscModal
          isOpen={customImgModal}
          onClose={() => setCustomImgModal(false)}
          onSubmit={uploadCropped}
        >
          <div className='flex flex-col w-full h-[55vh] bg-white rounded-xl shadow-lg'>
            <div className='flex-1 relative bg-gray-100'>
              <Cropper
                image={imgSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
                classes={{
                  containerClassName: '',
                  cropAreaClassName: '',
                  mediaClassName: '',
                }}
              />
            </div>

            <Slider
              aria-label='Zoom'
              value={zoom}
              max={10}
              step={1}
              min={1}
              onChange={handleChange}
            />
          </div>
        </MiscModal>
      )}
    </>
  )
}
