import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { isCloudinaryConfigured, uploadImage } from '../utils/cloudinary'

interface ImageUploadProps {
  imageUrl: string
  onImageChange: (url: string) => void
  onUploadingChange: (uploading: boolean) => void
}

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE = 5 * 1024 * 1024

function ImageUpload({ imageUrl, onImageChange, onUploadingChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const configured = isCloudinaryConfigured()

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files ? event.target.files[0] : null
    // Se vacía el input para poder elegir el mismo fichero otra vez
    event.target.value = ''

    if (!file) {
      return
    }

    setError('')
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Solo se permiten imágenes JPG, PNG o WEBP.')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('La imagen no puede superar los 5 MB.')
      return
    }

    onImageChange('')
    setUploading(true)
    onUploadingChange(true)

    uploadImage(file)
      .then((url) => {
        setUploading(false)
        onUploadingChange(false)
        onImageChange(url)
      })
      .catch((uploadError: Error) => {
        setUploading(false)
        onUploadingChange(false)
        setError(uploadError.message)
      })
  }

  const handleRemove = () => {
    setError('')
    onImageChange('')
  }

  return (
    <div className="image-upload">
      <label htmlFor="review-image">Imagen (opcional)</label>
      {configured ? (
        <p className="image-help">
          JPG, PNG o WEBP. Máximo 5 MB. La imagen se sube a Cloudinary.
        </p>
      ) : (
        <p className="image-warning">La subida de imágenes no está configurada.</p>
      )}
      <input
        id="review-image"
        className="image-input"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={!configured || uploading}
        onChange={handleFileChange}
      />

      {uploading ? (
        <p className="image-uploading" role="status">
          Subiendo imagen...
        </p>
      ) : null}

      {error ? (
        <p className="image-error" role="alert">
          {error}
        </p>
      ) : null}

      {imageUrl ? (
        <div className="image-preview-block">
          <img
            className="image-preview"
            src={imageUrl}
            alt="Vista previa de la imagen de la reseña"
          />
          <a
            className="image-url"
            href={imageUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {imageUrl}
          </a>
          <button type="button" className="btn-secondary image-remove" onClick={handleRemove}>
            Quitar imagen
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default ImageUpload
