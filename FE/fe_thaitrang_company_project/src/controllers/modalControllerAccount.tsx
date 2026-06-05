import {BaseModal} from '@app/components/common/BaseModal';
import {Modal} from 'antd';
import {modalSizes} from "@app/constants/modalSizes";

export const onConfirmAccount = (
    title: string,
    content: any,
    onOk: () => void,
    onCancel?: () => void,
    size?: 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'largest'
): void => {
    BaseModal.warning({
        title: title,
        content: content,
        closable: true,
        okCancel: true,
        width: size ? modalSizes[size] : modalSizes['medium'],
        onOk: () => {
            Modal.destroyAll();
            onOk();
        },
        onCancel: () => {
            Modal.destroyAll();
            if (onCancel) {
                onCancel();
            }
        },
    });
};

