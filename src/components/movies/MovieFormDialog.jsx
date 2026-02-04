import { useEffect } from 'react'
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    OutlinedInput,
    Chip,
    FormHelperText,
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
    poster: Yup.string().url('Enter a valid URL'),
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

                        <FormControl fullWidth error={formik.touched.genre && Boolean(formik.errors.genre)}>
                            <InputLabel id='genre-label'>Genres</InputLabel>
                            <Select
                                labelId='genre-label'
                                id='genre'
                                name='genre'
                                multiple
                                value={formik.values.genre}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                input={<OutlinedInput label='Genres' />}
                                renderValue={(selected) => (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selected.map((value) => (
                                            <Chip key={value} label={value} size='small' />
                                        ))}
                                    </Box>
                                )}
                            >
                                {GENRES.map((name) => (
                                    <MenuItem key={name} value={name}>
                                        {name}
                                    </MenuItem>
                                ))}
                            </Select>
                            <FormHelperText>{formik.touched.genre && formik.errors.genre}</FormHelperText>
                        </FormControl>

                        <TextField
                            fullWidth
                            id='poster'
                            name='poster'
                            label='Poster URL (Optional)'
                            value={formik.values.poster}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.poster && Boolean(formik.errors.poster)}
                            helperText={formik.touched.poster && formik.errors.poster}
                            placeholder='https://example.com/poster.jpg'
                        />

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
