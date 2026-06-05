import { notificationController } from '@app/controllers/notificationController'
import { isRejectedWithValue, Middleware } from '@reduxjs/toolkit'

/**
 * PostCategory a warning and show a toast!
 */
export const errorLoggingMiddleware: Middleware = () => (next) => (action) => {
    if (isRejectedWithValue(action)) {
        notificationController.error({ message: action.payload })
    }

    return next(action)
}
