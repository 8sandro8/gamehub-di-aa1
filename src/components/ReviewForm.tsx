import { useState } from 'react'
import { useForm } from 'react-hook-form'
import ImageUpload from './ImageUpload'
import type { ReviewFormData } from '../types/review'

interface ReviewFormProps {
  onSave: (data: ReviewFormData, imageUrl: string) => boolean
}

function ReviewForm({ onSave }: ReviewFormProps) {
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [uploadingImage, setUploadingImage] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewFormData>({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      rating: '',
      comment: '',
      accept: false,
    },
  })

  const onSubmit = (data: ReviewFormData) => {
    const cleanData: ReviewFormData = {
      name: data.name.trim(),
      email: data.email.trim(),
      rating: data.rating,
      comment: data.comment.trim(),
      accept: data.accept,
    }

    const saved = onSave(cleanData, imageUrl)
    if (saved) {
      setMessage('Reseña guardada en este navegador.')
      setIsError(false)
      reset()
      setImageUrl('')
    } else {
      setMessage('No se ha podido guardar la reseña.')
      setIsError(true)
    }
  }

  const onInvalid = () => {
    setMessage('')
  }

  return (
    <form className="review-form" onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
      <div className="review-field">
        <label htmlFor="review-name">Nombre</label>
        <input
          id="review-name"
          className="review-input"
          type="text"
          placeholder="Entre 2 y 40 caracteres"
          aria-invalid={errors.name ? 'true' : 'false'}
          {...register('name', {
            validate: (value) => {
              const name = value.trim()
              if (name.length === 0) {
                return 'El nombre es obligatorio'
              }
              if (name.length < 2) {
                return 'Escribe al menos 2 letras'
              }
              if (name.length > 40) {
                return 'Máximo 40 caracteres'
              }
              return true
            },
          })}
        />
        {errors.name ? (
          <p className="review-error" role="alert">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="review-field">
        <label htmlFor="review-email">Email</label>
        <input
          id="review-email"
          className="review-input"
          type="email"
          placeholder="nombre@correo.com"
          aria-invalid={errors.email ? 'true' : 'false'}
          {...register('email', {
            validate: (value) => {
              const email = value.trim()
              if (email.length === 0) {
                return 'El email es obligatorio'
              }
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return 'Escribe un email válido, por ejemplo nombre@correo.com'
              }
              return true
            },
          })}
        />
        {errors.email ? (
          <p className="review-error" role="alert">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="review-field">
        <label htmlFor="review-rating">Nota (del 1 al 5)</label>
        <select
          id="review-rating"
          className="review-select"
          aria-invalid={errors.rating ? 'true' : 'false'}
          {...register('rating', { required: 'Elige una nota' })}
        >
          <option value="">Elige una nota</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
        {errors.rating ? (
          <p className="review-error" role="alert">
            {errors.rating.message}
          </p>
        ) : null}
      </div>

      <div className="review-field">
        <label htmlFor="review-comment">Comentario</label>
        <textarea
          id="review-comment"
          className="review-textarea"
          placeholder="Entre 10 y 500 caracteres"
          aria-invalid={errors.comment ? 'true' : 'false'}
          {...register('comment', {
            validate: (value) => {
              const comment = value.trim()
              if (comment.length === 0) {
                return 'El comentario es obligatorio'
              }
              if (comment.length < 10) {
                return 'Escribe al menos 10 caracteres'
              }
              if (comment.length > 500) {
                return 'Máximo 500 caracteres'
              }
              return true
            },
          })}
        />
        {errors.comment ? (
          <p className="review-error" role="alert">
            {errors.comment.message}
          </p>
        ) : null}
      </div>

      <ImageUpload
        imageUrl={imageUrl}
        onImageChange={setImageUrl}
        onUploadingChange={setUploadingImage}
      />

      <div className="review-field">
        <label className="review-checkbox" htmlFor="review-accept">
          <input
            id="review-accept"
            className="review-checkbox-input"
            type="checkbox"
            aria-invalid={errors.accept ? 'true' : 'false'}
            {...register('accept', {
              required: 'Tienes que marcar la casilla para publicar',
            })}
          />
          <span>
            Acepto que mi reseña se guarde en este navegador y la imagen, si la hay, en
            Cloudinary
          </span>
        </label>
        {errors.accept ? (
          <p className="review-error" role="alert">
            {errors.accept.message}
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn-primary review-submit" disabled={uploadingImage}>
        Publicar reseña
      </button>

      {message ? (
        <p
          className={
            isError
              ? 'review-message review-message-error'
              : 'review-message review-message-success'
          }
          role={isError ? 'alert' : 'status'}
        >
          {message}
        </p>
      ) : null}
    </form>
  )
}

export default ReviewForm
