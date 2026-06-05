import {UserOutlined} from '@ant-design/icons'
import {BaseAvatar} from '@app/components/common/BaseAvatar'
import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {notificationController} from '@app/controllers/notificationController'
import {LoginResponse} from '@app/domain/AuthModel'
import {useAppSelector} from '@app/hooks/reduxHooks'
import {Row} from 'antd'
import React, {useState} from 'react'
import {useTranslation} from 'react-i18next'
import * as S from './ProfileInfo.styles'

interface ProfileInfoProps {
    profileData: LoginResponse | null
}

export const ProfileInfo: React.FC<ProfileInfoProps> = ({profileData}) => {
    const avatar = useAppSelector((state) => state.profile)
    const {t} = useTranslation()
    const [, setSelectedImage] = useState<File | null>(null)
    const [imageDataURL, setImageDataURL] = useState<any>()
    const [isChangeImage, setIsChangeImage] = useState<boolean>(false)
    const [isLoading, setIsLoadImage] = useState<boolean>(false)

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setIsChangeImage(true);

        const file = event.target.files && event.target.files[0];

        if (file) {
            if (file.size <= 3.5 * 1024 * 1024) {
                setSelectedImage(file);

                const fileName = file.name;
                const fileExtension = fileName.split('.').pop();
                const contentType = `image/${fileExtension}`;

                const reader = new FileReader();
                reader.onload = (e) => {
                    const dataUrl = e.target?.result as string;
                    const base64 = dataUrl.split(',')[1];

                    const fileObject = {
                        name: fileName,
                        base64: base64,
                        contentType: contentType,
                    };
                    setImageDataURL(fileObject);
                };
                reader.readAsDataURL(file);
            } else {
                handleCancel();
                notificationController.warning({message: t('notifications.maxFile')});
            }
        }
    };

    const handleCancel = () => {
        setIsChangeImage(false)
        setImageDataURL(avatar)
    }
    const handleImage = () => {
        setIsLoadImage(true)
    }

    return profileData ? (
        <S.Wrapper>
            {imageDataURL?.base64 ? (
                <div style={{position: 'relative'}}>
                    <img
                        src={`data:${imageDataURL?.contentType};base64,${imageDataURL?.base64}`}
                        alt="Uploaded"
                        className='rounded-full w-40 h-40 mx-auto mb-8'/>
                    <div style={{position: 'absolute', top: '50%', transform: 'translate(-50%, -70%)', left: '50%'}}
                    >
                        <input type="file" accept="image/*" multiple id="file-input" onChange={handleImageChange}/>
                        <label
                            htmlFor="file-input"
                            className="custom-file-input rounded-full"
                        ></label>
                    </div>
                </div>
            ) : (
                <div className='relative'>
                    {avatar?.imageUrl ?
                        <img
                            src={avatar?.imageBase64}
                            alt="Uploaded"
                            className='rounded-full w-40 h-40 mx-auto mb-8'/>
                        :
                        <S.ImgWrapper>
                            <BaseAvatar icon={<UserOutlined/>} shape="circle" size={160}/>
                        </S.ImgWrapper>
                    }
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            transform: 'translate(-50%, -70%)',
                            left: '50%',
                        }}
                    >
                        <input type="file" accept="image/*" multiple id="file-input" onChange={handleImageChange}/>
                        <label
                            htmlFor="file-input"
                            className="custom-file-input rounded-full"
                        ></label>
                    </div>

                </div>
            )}

            <div className='mx-auto mb-4'>
                {isChangeImage && (
                    <Row>
                        <BaseButton loading={isLoading} style={{marginRight: 8}} type="primary"
                                    onClick={() => handleImage()}>
                            {t('buttons.save')}
                        </BaseButton>
                        <BaseButton ghost type="primary" onClick={() => handleCancel()}>
                            {t('common.cancel')}
                        </BaseButton>
                    </Row>
                )}
            </div>
            <S.Title className='text-main'>{avatar?.name}</S.Title>
            <p className='font-semibold'>{profileData?.response?.role}</p>
            <p className='italic'>{avatar?.email}</p>
        </S.Wrapper>
    ) : null
}
