import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import {CKEditor} from '@ckeditor/ckeditor5-react';
import React from 'react';

interface CKEditorProps {
    data: string;
    onChange: (data: string) => void;
}

const CKEditorComponent: React.FC<CKEditorProps> = ({data, onChange}) => {
    const handleChange = (event: any, editor: any) => {
        onChange(editor.getData());
    };

    return (
        <CKEditor
            config={{extraPlugins: [Base64UploadAdapterPlugin]}}
            editor={ClassicEditor as any}
            data={data}
            onChange={handleChange}
        />
    );
};

function Base64UploadAdapterPlugin(editor: any) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader: any) => new Base64UploadAdapter(loader);
}

class Base64UploadAdapter {
    constructor(private loader: any) {
    }

    upload() {
        return this.loader.file.then((file: File) =>
            new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve({default: reader.result as string});
                reader.onerror = (error) => reject(error);
                reader.readAsDataURL(file);
            })
        );
    }
}

export default CKEditorComponent;