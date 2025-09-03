import type { AppProps } from 'next/app'
import { useEffect } from 'react'
import '../src/app/globals.css'


function MyApp({ Component, pageProps }: AppProps) {
    useEffect(() => {
        if (process.env.NODE_ENV === 'development') {
            // dynamically import so production bundle not affected
            import('@/msw/browser').then(({ worker }) => {
                worker.start()
            })
        }
    }, [])


    return <Component {...pageProps} />
}


export default MyApp