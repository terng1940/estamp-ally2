import axios from 'utils/axios';
import { CustomException } from 'exceptions/CustomException';
import ApiPaths from 'utils/constants/apiPaths';

const SYSTEM = import.meta.env.VITE_SYSTEM;

export async function fetchResetPasswordService(body) {
    try {
        const response = await axios.post(ApiPaths.resetPassword, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchPendingDocumentReviewService(body) {
    try {
        const response = await axios.get(ApiPaths.pendingDocumentReview, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchDocumentReviewService(body) {
    try {
        const response = await axios.post(ApiPaths.documentReview, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchAuthParkingService() {
    try {
        const response = await axios.get(ApiPaths.authParking, { params: { system_code: SYSTEM } });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchGetRejectionReasonAllService(body) {
    try {
        const response = await axios.get(ApiPaths.getRejectionReasonAll, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchMonthlyCustomerApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.monthlyCustomer, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchDeactivateRegistrationApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.deactivateRegistration, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchMemberOverviewApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.memberOverview, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchTransactionApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.transactionAll, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchTransactionOverviewApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.transactionOverview, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchPendingSubscriptionPaymentsService(body) {
    try {
        const response = await axios.get(ApiPaths.pendingSubscriptionPaymentsService, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchMonthlyFeeService(body) {
    try {
        const response = await axios.get(ApiPaths.monthlyFee, { params: body });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchOrderMemberService(body) {
    try {
        const response = await axios.get(ApiPaths.orderMember, { params: body });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchCalculationMonthlyFeeService(body) {
    try {
        const response = await axios.post(ApiPaths.calculationMonthlyFee, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchPaymentCashService(body) {
    try {
        const response = await axios.post(ApiPaths.paymentCash, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchPaymentCreditCardService(body) {
    try {
        const response = await axios.post(ApiPaths.paymentCreditCard, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchPaymentQRService(body) {
    try {
        const response = await axios.post(ApiPaths.paymentQR, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchParkingReportService(body) {
    try {
        const response = await axios.get(ApiPaths.exportParkingReport, {
            params: body.toJSON(),
            responseType: 'arraybuffer', // <-- สำคัญ
            headers: {
                Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            }
        });

        if (response.status === 200) {
            return { response: response.data }; // ได้เป็น ArrayBuffer
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchSubscribeMonthlyService(body) {
    try {
        const response = await axios.post(ApiPaths.subscribeMonthlyMemberShip, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchUploadfileService(body) {
    try {
        const response = await axios.post(ApiPaths.uploadfile, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchVehicleTypeIDService(body) {
    try {
        const response = await axios.get(ApiPaths.vehicleTypeID, {
            params: body
        });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchProvinceAllService(body) {
    try {
        const response = await axios.get(ApiPaths.provinceAll, {
            params: body
        });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchDocumentRequiredService(body) {
    try {
        const response = await axios.get(ApiPaths.documentRequired, {
            params: body // <-- ส่ง sort_lang เป็น query parameter
        });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchbrandAllService(body) {
    try {
        const response = await axios.get(ApiPaths.brandAll, {
            params: body // <-- ส่ง sort_lang เป็น query parameter
        });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchStampTimeoutService(body) {
    try {
        const response = await axios.post(ApiPaths.stampTimeout, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchChangeLicenceplateService(body) {
    try {
        const response = await axios.patch(ApiPaths.changeLicenceplate, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchParkInfoApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.parkInfoService, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchParkPaymentReport(body) {
    try {
        const response = await axios.get(ApiPaths.parkPaymentReport, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchMembershipPaymentReport(body) {
    try {
        const response = await axios.get(ApiPaths.membershipPaymentReport, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchEstampReport(body) {
    try {
        const response = await axios.get(ApiPaths.estampReport, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchParkPaymentReportService(body) {
    try {
        const response = await axios.get(ApiPaths.exportPaymentReportParking, {
            params: body.toJSON(),
            responseType: 'arraybuffer', // <-- สำคัญ
            headers: {
                Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            }
        });

        if (response.status === 200) {
            return { response: response.data }; // ได้เป็น ArrayBuffer
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchMembershipPaymentReportService(body) {
    try {
        const response = await axios.get(ApiPaths.exportPaymentReportMembershipFee, {
            params: body.toJSON(),
            responseType: 'arraybuffer', // <-- สำคัญ
            headers: {
                Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            }
        });

        if (response.status === 200) {
            return { response: response.data }; // ได้เป็น ArrayBuffer
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchEstampReportService(body) {
    try {
        const response = await axios.get(ApiPaths.exportEstampReport, {
            params: body.toJSON(),
            responseType: 'arraybuffer', // <-- สำคัญ
            headers: {
                Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            }
        });

        if (response.status === 200) {
            return { response: response.data }; // ได้เป็น ArrayBuffer
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchInvoiceRequestApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.invoiceRequest, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchCreateInvoiceApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.createInvoice, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchGetInvoiceApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.getInvoice, { params: body });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchlandInfoApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.landInfo, { params: body });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchgetDiscountApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.getDiscount, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchOverviewDailyPaymentApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.overviewDailyPayment, {
            params: body.toJSON()
        });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchOverviewMonthlyPaymentApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.overviewMonthlyPayment, {
            params: body.toJSON()
        });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchRenewMemberApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.renewMember, body);
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchExportReportPR05Service(body) {
    try {
        const response = await axios.get(ApiPaths.exportReportPR05, {
            params: body.toJSON(),
            responseType: 'arraybuffer', // <-- สำคัญ
            headers: {
                Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            }
        });

        if (response.status === 200) {
            return { response: response.data }; // ได้เป็น ArrayBuffer
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchGetReportPR05(body) {
    try {
        const response = await axios.get(ApiPaths.getReportPR05, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchMemberInfo(body) {
    try {
        const response = await axios.get(ApiPaths.memberInfo, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchStampTimeOutReport(body) {
    try {
        const response = await axios.get(ApiPaths.stampTimeOutReport, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchExportStampTimeOutService(body) {
    try {
        const response = await axios.get(ApiPaths.exportStampTimeOut, {
            params: body.toJSON(),
            responseType: 'arraybuffer', // <-- สำคัญ
            headers: {
                Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            }
        });

        if (response.status === 200) {
            return { response: response.data }; // ได้เป็น ArrayBuffer
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchPaymentExpiredApiStore(body) {
    try {
        const response = await axios.get(ApiPaths.pendingPaymentExpired, { params: body.toJSON() });
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchEditPaymentExpiredApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.editPaymentExpired, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchEditStartParkingApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.editStartParking, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchEditLicensePlateApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.editLicensePlate, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}

export async function fetchEditMonthlySubscriptionApiStore(body) {
    try {
        const response = await axios.post(ApiPaths.editMonthlySubscription, body.toJSON());
        if (response.status == 200) {
            return { response: response.data };
        } else {
            const data = response.data;
            return {
                error: new CustomException(data.message || 'Unknown error occurred', {
                    statusCode: response?.status,
                    messageCode: data?.message_code
                })
            };
        }
    } catch (e) {
        if (e.response) {
            const data = e.response.data;
            return {
                error: new CustomException(data.message || 'Network error', {
                    statusCode: e.response.status,
                    messageCode: data?.message_code
                })
            };
        } else {
            return {
                error: new CustomException('Unexpected error occurred: ' + e.message)
            };
        }
    }
}
