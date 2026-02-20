import { useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Autocomplete,
  Chip,
  FormHelperText,
  Typography,
} from '@mui/material'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { GENRES } from '../../utils/fakeData'

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  rating: Yup.number()
    .required('Rating is required')
    .min(0, 'Rating cannot be less than 0')
    .max(10, 'Rating cannot exceed 10'),
  release_date: Yup.string().required('Release date is required'),
  description: Yup.string(),
  poster: Yup.string(),
})

const MovieFormDialog = ({ open, onClose, onSubmit, movie, mode = 'add' }) => {
  const formik = useFormik({
    initialValues: {
      title: '',
      rating: 0,
      release_date: new Date().toISOString().split('T')[0],
      description: '',
      poster: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      onSubmit(values)
      onClose()
    },
  })

  useEffect(() => {
    if (movie && mode === 'edit') {
      formik.setValues({
        title: movie.title || '',
        rating: movie.rating || 0,
        release_date: movie.release_date
          ? movie.release_date.split('T')[0]
          : new Date().toISOString().split('T')[0],
        description: movie.description || '',
        poster: movie.poster || '',
      })
    } else if (mode === 'add') {
      formik.resetForm()
    }
  }, [movie, mode, open])

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        formik.setFieldValue('poster', reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth='sm' fullWidth>
      <DialogTitle sx={{ fontWeight: 600 }}>
        {mode === 'edit' ? 'Edit Movie' : 'Add New Movie'}
      </DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              fullWidth
              id='title'
              name='title'
              label='Movie Title'
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
            />

            <TextField
              fullWidth
              id='rating'
              name='rating'
              label='Rating (0-10)'
              type='number'
              inputProps={{ step: 0.1, min: 0, max: 10 }}
              value={formik.values.rating}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.rating && Boolean(formik.errors.rating)}
              helperText={formik.touched.rating && formik.errors.rating}
            />

            <TextField
              fullWidth
              id='release_date'
              name='release_date'
              label='Release Date'
              type='date'
              InputLabelProps={{ shrink: true }}
              value={formik.values.release_date}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.release_date && Boolean(formik.errors.release_date)}
              helperText={formik.touched.release_date && formik.errors.release_date}
            />

            <Box sx={{ border: '1px solid #c4c4c4', borderRadius: 1, p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button variant='outlined' component='label'>
                  Upload Poster
                  <input type='file' hidden accept='image/*' onChange={handleFileChange} />
                </Button>
                {formik.values.poster && (
                  <Typography variant='body2' noWrap sx={{ maxWidth: 200 }}>
                    Image selected
                  </Typography>
                )}
              </Box>
              {formik.touched.poster && formik.errors.poster && (
                <FormHelperText error>{formik.errors.poster}</FormHelperText>
              )}
              {formik.values.poster && (
                <Box sx={{ mt: 2, textAlign: 'center' }}>
                  <img
                    src={formik.values.poster}
                    alt='Preview'
                    style={{ maxHeight: 150, borderRadius: 4, maxWidth: '100%' }}
                  />
                </Box>
              )}
            </Box>

            <TextField
              fullWidth
              id='description'
              name='description'
              label='Description'
              multiline
              rows={3}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color='inherit'>
            Cancel
          </Button>
          <Button type='submit' variant='contained' color='primary'>
            {mode === 'edit' ? 'Update Movie' : 'Add Movie'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default MovieFormDialog
