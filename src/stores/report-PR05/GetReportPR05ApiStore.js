import { fetchGetReportPR05 } from 'api/services';
import { makeAutoObservable } from 'mobx';

export class GetReportPR05ApiStore {
    isLoading = false;
    isError = false;
    statusCode = null;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    updateIsLoading = (value) => {
        this.isLoading = value;
    };

    updateIsError = (value) => {
        this.isError = value;
    };

    updateStatusCode = (code) => {
        this.statusCode = code;
    };

    handleGetReportPR05Service = async (body) => {
        try {
            this.updateIsError(false);
            this.updateStatusCode(null);
            this.updateIsLoading(true);
            const result = await fetchGetReportPR05(body);
            if (result.error) {
                this.updateIsError(true);
                this.updateStatusCode(result.error.statusCode);
                return result;
            }
            return result;
        } catch (e) {
            this.updateIsError(true);
            return { error: { message: `Unexpected error: ${e.message}` } };
        } finally {
            this.updateIsLoading(false);
        }
    };
}
