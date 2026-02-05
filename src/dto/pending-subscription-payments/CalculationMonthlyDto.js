export class CalculationMonthlyDto {
    constructor({ orderUuid, startDate, durationMonth }) {
        this.orderUuid = orderUuid;
        this.startDate = startDate;
        this.durationMonth = durationMonth;
    }

    toJSON() {
        return {
            order_uuid: this.orderUuid,
            start_date: this.startDate,
            duration_month: this.durationMonth,
        };
    }
}
