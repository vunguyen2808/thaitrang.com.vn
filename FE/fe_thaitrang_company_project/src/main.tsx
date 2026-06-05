import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App'
import './i18n'
import './index.css'
import reportWebVitals from './reportWebVitals'
import * as serviceWorkerRegistration from './serviceWorkerRegistration'
import { store } from './store/store'
import './styles/tailwind.css'

interface EventTarget {
    state?: 'activated'
}

const container = document.getElementById('root') as HTMLElement
const root = createRoot(container)

root.render(
    <React.StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    </React.StrictMode>,
)

serviceWorkerRegistration.register({
    onUpdate: (registration) => {
        const waitingServiceWorker = registration.waiting

        if (waitingServiceWorker) {
            waitingServiceWorker.addEventListener('statechange', (event) => {
                if ((event.target as EventTarget).state === 'activated') window.location.reload()
            })
            waitingServiceWorker.postMessage({ type: 'SKIP_WAITING' })
        }
    },
})

reportWebVitals()
