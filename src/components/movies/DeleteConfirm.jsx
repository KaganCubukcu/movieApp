import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
} from '@mui/material'

const DeleteConfirm = ({ open, onClose, onConfirm, movieTitle }) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby='delete-dialog-title'
            aria-describedby='delete-dialog-description'
        >
            <DialogTitle id='delete-dialog-title'>Confirm Deletion</DialogTitle>
            <DialogContent>
                <DialogContentText id='delete-dialog-description'>
                    Are you sure you want to delete <strong>{movieTitle}</strong> from your collection? This action cannot be undone.
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ pb: 3, px: 3 }}>
                <Button onClick={onClose} color='inherit' variant='outlined'>
                    Cancel
                </Button>
                <Button onClick={onConfirm} color='error' variant='contained' autoFocus>
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default DeleteConfirm
