import { Box, Typography, Button, Container, Paper, TextField } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

const validationSchema = Yup.object({
    email: Yup.string().email('Enter a valid email').required('Email is required'),
    password: Yup.string()
        .min(6, 'Password should be of minimum 6 characters length')
        .required('Password is required'),
})

const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [loginError, setLoginError] = useState(null);

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                setLoginError(null);
                await login({ email: values.email, password: values.password });

                navigate('/dashboard', { replace: true });
            } catch (error) {
                setLoginError(
                    error.response?.data?.message || "Login failed. Please try again."
                );
            }
        },
    })

    return (
        <Container maxWidth='sm'>
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
                    <Typography component='h1' variant='h4' align='center' gutterBottom fontWeight='bold'>
                        Movie App
                    </Typography>
                    <Typography variant='body1' align='center' color='text.secondary' sx={{ mb: 3 }}>
                        Sign in to manage your collection
                    </Typography>

                    <form onSubmit={formik.handleSubmit}>
                        <TextField
                            fullWidth
                            id='email'
                            name='email'
                            label='Email Address'
                            margin='normal'
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                        />
                        <TextField
                            fullWidth
                            id='password'
                            name='password'
                            label='Password'
                            type='password'
                            margin='normal'
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.password && Boolean(formik.errors.password)}
                            helperText={formik.touched.password && formik.errors.password}
                        />
                        <Button
                            color='primary'
                            variant='contained'
                            fullWidth
                            type='submit'
                            size='large'
                            sx={{ mt: 3, py: 1.5, fontWeight: 'bold' }}
                        >
                            Sign In
                        </Button>
                    </form>

                    <Box sx={{ mt: 3 }}>
                        <Typography variant='body2' color='text.secondary' align='center'>
                            Hint: You can use any email and 6+ char password.
                        </Typography>
                    </Box>
                </Paper>
            </Box>
        </Container>
    )
}

export default LoginPage
