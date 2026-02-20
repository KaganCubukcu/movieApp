import { useMemo } from 'react'
import Chart from 'react-apexcharts'
import { Box, Grid, Paper, Typography, Card, CardContent, useTheme, Stack } from '@mui/material'
import { useMovies } from '../../context/MovieContext'

const AnalyticsDashboard = () => {
  const { movies } = useMovies()
  const theme = useTheme()

  const stats = useMemo(() => {
    const yearCounts = {}
    let totalRating = 0
    let ratedMoviesCount = 0

    movies.forEach((movie) => {
      // Calculate Average Rating
      if (movie.rating && typeof movie.rating === 'number') {
        totalRating += movie.rating
        ratedMoviesCount++
      }

      // Calculate Decoding using Release Date
      if (movie.release_date) {
        // Handle ISO strings from database
        const releaseYear = new Date(movie.release_date).getFullYear()
        if (!isNaN(releaseYear)) {
          const decade = Math.floor(releaseYear / 10) * 10
          yearCounts[decade] = (yearCounts[decade] || 0) + 1
        }
      }
    })

    const avgRating = ratedMoviesCount > 0 ? (totalRating / ratedMoviesCount).toFixed(1) : 'N/A'

    const sortedDecades = Object.keys(yearCounts).sort()
    const yearSeries = sortedDecades.map((d) => yearCounts[d])
    const yearLabels = sortedDecades.map((d) => `${d}s`)

    return {
      yearSeries,
      yearLabels,
      totalMovies: movies.length,
      averageRating: avgRating,
    }
  }, [movies])

  const yearOptions = {
    chart: {
      id: 'years-bar',
      toolbar: { show: false },
      fontFamily: theme.typography.fontFamily,
      foreColor: theme.palette.text.primary,
    },
    xaxis: {
      categories: stats.yearLabels,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: theme.palette.text.secondary } },
    },
    yaxis: {
      labels: { style: { colors: theme.palette.text.secondary } },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: '50%',
        distributed: true,
      },
    },
    colors: [theme.palette.primary.main],
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      borderColor: theme.palette.divider,
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
    },
    tooltip: {
      theme: theme.palette.mode,
    },
  }

  return (
    <Box sx={{ mt: 8, mb: 4 }}>
      <Typography variant='h5' gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Collection Insights
      </Typography>

      <Grid container spacing={4}>
        {/* Summary Cards */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3} sx={{ height: '100%', justifyContent: 'center' }}>
            <Card
              elevation={2}
              sx={{
                borderRadius: 3,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                color: 'primary.contrastText',
                transition: 'transform 0.3s',
                '&:hover': { transform: 'translateY(-5px)' },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant='overline'
                  sx={{ opacity: 0.8, fontSize: '0.75rem', fontWeight: 700, letterSpacing: 1.2 }}
                >
                  Total Movies
                </Typography>
                <Typography variant='h2' sx={{ fontWeight: 800 }}>
                  {stats.totalMovies}
                </Typography>
              </CardContent>
            </Card>
            <Card
              elevation={2}
              sx={{
                borderRadius: 3,
                transition: 'transform 0.3s',
                '&:hover': { transform: 'translateY(-5px)' },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant='overline'
                  color='secondary'
                  sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: 1.2 }}
                >
                  Average Rating
                </Typography>
                <Typography variant='h3' sx={{ fontWeight: 700, color: 'text.primary' }}>
                  {stats.averageRating ? `⭐ ${stats.averageRating}` : 'N/A'}
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Decade Distribution */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={2}
            sx={{ p: 3, borderRadius: 3, height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            <Typography
              variant='subtitle1'
              gutterBottom
              sx={{
                fontWeight: 700,
                color: 'text.secondary',
                textTransform: 'uppercase',
                fontSize: '0.75rem',
                letterSpacing: 1,
              }}
            >
              Release Era
            </Typography>
            <Box
              sx={{
                flexGrow: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pt: 2,
              }}
            >
              <Chart
                options={yearOptions}
                series={[{ name: 'Movies', data: stats.yearSeries }]}
                type='bar'
                width='100%'
                height={280}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default AnalyticsDashboard
