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
    director: Yup.string().required('Director is required'),
    year: Yup.number()
        .required('Year is required')
        .min(1888, 'Year must be at least 1888')
        .max(new Date().getFullYear(), 'Year cannot be in the future'),
    genre: Yup.array().min(1, 'Select at least one genre').required('Genre is required'),
    description: Yup.string(),
    poster: Yup.string(),
})

const MovieFormDialog = ({ open, onClose, onSubmit, movie, mode = 'add' }) => {
    const formik = useFormik({
        initialValues: {
            title: '',
            director: '',
            year: new Date().getFullYear(),
            genre: [],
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
                director: movie.director || '',
                year: movie.year || new Date().getFullYear(),
                genre: movie.genre || [],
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
                            id='director'
                            name='director'
                            label='Director'
                            value={formik.values.director}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.director && Boolean(formik.errors.director)}
                            helperText={formik.touched.director && formik.errors.director}
                        />

                        <TextField
                            fullWidth
                            id='year'
                            name='year'
                            label='Release Year'
                            type='number'
                            value={formik.values.year}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.year && Boolean(formik.errors.year)}
                            helperText={formik.touched.year && formik.errors.year}
                        />

                        <Autocomplete
                            multiple
                            id='genre'
                            options={GENRES}
                            freeSolo
                            value={formik.values.genre}
                            onChange={(event, newValue) => {
                                formik.setFieldValue('genre', newValue)
                            }}
                            renderTags={(value, getTagProps) =>
                                value.map((option, index) => {
                                    const { key, ...tagProps } = getTagProps({ index });
                                    return <Chip key={key} variant="outlined" label={option} {...tagProps} />;
                                })
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label='Genres'
                                    placeholder='Select or type genre'
                                    error={formik.touched.genre && Boolean(formik.errors.genre)}
                                    helperText={formik.touched.genre && formik.errors.genre}
                                />
                            )}
                        />

                        <Box sx={{ border: '1px solid #c4c4c4', borderRadius: 1, p: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Button
                                    variant="outlined"
                                    component="label"
                                >
                                    Upload Poster
                                    <input
                                        type="file"
                                        hidden
                                        accept="image/*"
                                        onChange={handleFileChange}
                                    />
                                </Button>
                                {formik.values.poster && (
                                    <Typography variant="body2" noWrap sx={{ maxWidth: 200 }}>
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
                                        alt="Preview"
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
