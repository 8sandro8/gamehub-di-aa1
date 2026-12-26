interface CloudinaryResponse {
  secure_url?: string
}

const CLOUDINARY_API = 'https://api.cloudinary.com/v1_1'

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME &&
      import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
  )
}

export function uploadImage(file: File): Promise<string> {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

  if (!cloudName || !uploadPreset) {
    return Promise.reject(new Error('La subida de imágenes no está configurada.'))
  }

  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', uploadPreset)

  return fetch(`${CLOUDINARY_API}/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('No se ha podido subir la imagen. Inténtalo de nuevo.')
      }
      return response.json()
    })
    .then((data: CloudinaryResponse) => {
      if (!data.secure_url) {
        throw new Error('Cloudinary no ha devuelto la URL de la imagen.')
      }
      return data.secure_url
    })
    .catch((error) => {
      if (error instanceof TypeError) {
        throw new Error('No se ha podido conectar con Cloudinary. Revisa tu conexión.')
      }
      throw error
    })
}
