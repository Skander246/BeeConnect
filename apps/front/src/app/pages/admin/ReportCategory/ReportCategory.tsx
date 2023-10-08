import { useContext, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import Submit from '@components/inputs/Submit';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CREATE_CATEGORY_REPORT_MUTATION,
  REPORT_CATEGORIES_QUERY,
  REPORT_CATEGORY_QUERY,
  DELETE_CATEGORY_REPORT_MUTATION,
  UPDATE_CATEGORY_REPORT_MUTATION,
} from '@libs/requests/reportCategory/documents';
import Cloud from '@mui/icons-material/CloudUpload';
import TextField from '@mui/material/TextField';

const updatePaths = [
  'id',
  'title',
  'icon',
] satisfies (typeof REPORT_CATEGORY_QUERY._paths)[];

interface CategoryReportFormProps
  extends CrudFormProps<typeof REPORT_CATEGORY_QUERY, typeof updatePaths> {
  isCreate?: boolean;
  onSubmit: (values: { title: string; icon: File }) => void;
}

const schema = z.object({
  title: z.string(),
  icon: z.custom<File>(),
});

function CategoryReportForm({
  onSubmit,
  isCreate,
  item,
}: CategoryReportFormProps) {
  const open = useContext(SnackBarContext);
  const { handleSubmit, register, reset, setValue } = useForm({
    defaultValues: {
      title: '',
      icon: {} as File,
    },
    resolver: zodResolver(schema),
  });
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewFile, setPreview] = useState<string>('');

  const handleClick = () => {
    inputRef.current?.click();
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.currentTarget.files ?? []);
    validateFile(files);
  };
  const validateFile = (files: File[] | null) => {
    if (files?.length) {
      const f = files[0];
      if (!f.type.startsWith('image/')) {
        open({ message: 'Please select an image file', severity: 'error' });
      } else {
        setSelectedFiles(files);
        setValue('icon', files[0]);
      }
    }
  };
  useEffect(() => {
    if (item) {
      reset({ title: item.title });
      setPreview(item.icon);
    }
  }, [item, reset, setPreview]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () =>
        open({ message: 'Donnés invalides', severity: 'error' }),
      )}
      css={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        gap: '1rem',
      }}
    >
      <h2
        css={{
          marginBottom: '0.75rem',
          textAlign: 'center',
          fontWeight: 'bold',
          fontSize: '1.5rem',
        }}
      >
        {isCreate ? 'Ajouter une catégorie' : 'Modifier une catégorie'}
      </h2>
      <div
        css={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: '1rem',
          overflowX: 'hidden',
          padding: '0.5rem',
        }}
      >
        <TextField
          {...register('title')}
          type="text"
          label="Title"
          css={{
            width: '100%',
          }}
        />
        <div
          onClick={handleClick}
          css={{
            marginBottom: '1rem',
            padding: '1rem',
            display: 'flex',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: '#FFA500',
            color: '#FF5A00',
            borderRadius: '0.5rem',
            cursor: 'pointer',
          }}
        >
          <div
            css={{
              padding: '1rem',
              marginTop: '1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Cloud />
            <span>
              {selectedFiles.length
                ? 'Click to change file'
                : 'Choose some files to upload'}
            </span>
            <input
              type="file"
              ref={inputRef}
              css={{
                display: 'none',
              }}
              onChange={handleChange}
            />
          </div>
          {!!selectedFiles.length && (
            <div
              css={{
                padding: '1rem',
                marginTop: '1rem',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              {selectedFiles.map((file, i) => {
                return (
                  <div key={file.name}>
                    <img
                      src={URL.createObjectURL(file)}
                      alt="prev"
                      width={24}
                      height={24}
                    />
                    <span
                      key={i}
                      css={{
                        color: '#FF5A00',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {file.name}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          {previewFile && !selectedFiles.length && (
            <img src={previewFile} alt="prev" width={24} height={24} />
          )}
        </div>
      </div>

      <Submit
        type="submit"
        fullWidth
        variant="contained"
        css={{
          color: 'white',
          width: '100%',
        }}
      >
        Soumettre
      </Submit>
    </form>
  );
}

const ReportCategory = makeCrud({
  List: REPORT_CATEGORIES_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Title', key: 'title', dataIndex: 'title' },
  ],
  Delete: DELETE_CATEGORY_REPORT_MUTATION,
  Update: UPDATE_CATEGORY_REPORT_MUTATION,
  Create: CREATE_CATEGORY_REPORT_MUTATION,
  Get: REPORT_CATEGORY_QUERY,
  Form: CategoryReportForm as any,
  paths: ['id', 'title', 'icon'],
  updatePaths,
});

export default ReportCategory;
