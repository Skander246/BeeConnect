import { useContext, useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { query } from '@libs/graphql';
import { REPORT_CATEGORIES_QUERY } from '@libs/requests/lib/reportCategory/documents';
import {
  CREATE_REPORT_TYPE_MUTATION,
  REPORT_TYPES_QUERY,
  REPORT_TYPE_QUERY,
  UPDATE_REPORT_TYPE_MUTATION,
  DELETE_REPORT_TYPE_MUTATION,
} from '@libs/requests/reportType/documents';
import Cloud from '@mui/icons-material/CloudUpload';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';

const useListReportCategory = query(REPORT_CATEGORIES_QUERY, [
  'id',
  'title',
  'icon',
]);

const updatePaths = [
  'title',
  'categoryId',
  'icon',
] satisfies (typeof REPORT_TYPE_QUERY._paths)[];

interface ReportTypeFormProps
  extends CrudFormProps<typeof REPORT_TYPE_QUERY, typeof updatePaths> {
  onSubmit: (values: typeof CREATE_REPORT_TYPE_MUTATION._variables) => void;
}

const schema = zod.object({
  title: zod.string(),
  categoryId: zod.string(),
  icon: zod.custom<File>(),
});

function ReportTypeForm({ onSubmit, isCreate, item }: ReportTypeFormProps) {
  const open = useContext(SnackBarContext);
  const { data: listReports } = useListReportCategory({
    fetchPolicy: 'network-only',
  });
  const [category, setCategory] = useState('');
  const [previewFile, setPreview] = useState<string>('');

  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      title: '',
      categoryId: '',
      icon: {} as File,
    },
    resolver: zodResolver(schema),
  });
  const onSelectCategory = (event: SelectChangeEvent) => {
    setCategory(event.target.value);
    setValue('categoryId', event.target.value);
  };
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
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
      reset({
        title: item.title,
        categoryId: item.categoryId,
      });
      setPreview(item.icon);
    }
  }, [item, reset, setPreview]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () =>
        open({ message: 'Donnés invalides', severity: 'error' }),
      )}
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        gap: '1rem',
      }}
    >
      <h2
        style={{
          marginBottom: '1.5rem',
          textAlign: 'center',
          fontWeight: 'bold',
          fontSize: '1.5rem',
        }}
      >
        {isCreate
          ? 'Ajouter un type de réclamation'
          : 'Modifier un type de réclamation'}
      </h2>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: '1rem',
          overflowX: 'hidden',
          padding: '0.5rem',
        }}
      >
        <TextField
          control={control}
          type="text"
          name="title"
          label="Title"
          style={{ width: '100%' }}
        />
        <FormControl fullWidth style={{ width: '100%' }}>
          <InputLabel id="demo-simple-select-label">Catégorie</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            value={category}
            label="category"
            onChange={onSelectCategory}
          >
            {listReports?.reportCategories.data.map((e) => (
              <MenuItem key={e.id} value={e.id}>
                {e.title}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div
        onClick={handleClick}
        style={{
          marginBottom: '1rem',
          marginTop: '1rem',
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
          style={{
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
            style={{ display: 'none' }}
            onChange={handleChange}
          />
        </div>
        {!!selectedFiles.length && (
          <div
            style={{
              padding: '1rem',
              marginTop: '1rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            {selectedFiles.map((file, i) => (
              <div key={file.name}>
                <img
                  src={URL.createObjectURL(file)}
                  alt="prev"
                  width={24}
                  height={24}
                />
                <span
                  key={i}
                  style={{
                    color: '#FF5A00',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {file.name}
                </span>
              </div>
            ))}
            {previewFile && !selectedFiles.length && (
              <img src={previewFile} alt="prev" width={24} height={24} />
            )}
          </div>
        )}
      </div>
      <Submit
        color="primary"
        type="submit"
        fullWidth
        variant="contained"
        style={{
          color: 'white',
          width: '100%',
        }}
      >
        Soumettre
      </Submit>
    </form>
  );
}

const Crud = makeCrud({
  List: REPORT_TYPES_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Title', key: 'title', dataIndex: 'title' },
  ],
  Delete: DELETE_REPORT_TYPE_MUTATION,
  Update: UPDATE_REPORT_TYPE_MUTATION,
  Create: CREATE_REPORT_TYPE_MUTATION,
  Get: REPORT_TYPE_QUERY,
  Form: ReportTypeForm as any,
  paths: ['id', 'title', 'icon'],
  updatePaths,
});

export default function ReportTypePage() {
  return <Crud />;
}
