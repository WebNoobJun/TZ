import styles from './ErrorTable.module.css';

export default function ErrorTable({errorMessage}: {errorMessage: string}){
    return <div style={{opacity: errorMessage ? 1 : 0}} className={styles.container}>
        <img src="/error.svg" alt="" width={25} height={25} />
        <p>{errorMessage}</p>
    </div>
}