// error message , status code, error codes, error

export class HttpException extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.status = status
    }
}
