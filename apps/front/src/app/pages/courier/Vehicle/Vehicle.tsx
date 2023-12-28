import { useContext, useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import Autocomplete, {
  AutocompleteOption,
} from '@components/inputs/AutoComplete';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { query } from '@libs/graphql';
import { BRANDS_QUERY, BRAND_QUERY } from '@libs/requests/brand/documents';
import { REPORT_CATEGORIES_QUERY } from '@libs/requests/lib/reportCategory/documents';
import { MODELS_QUERY, MODEL_QUERY } from '@libs/requests/model/documents';
import {
  CREATE_VEHICLE_MUTATION,
  UPDATE_VEHICLE_MUTATION,
  DELETE_VEHICLE_MUTATION,
  VEHICLES_QUERY,
  VEHICLE_QUERY,
} from '@libs/requests/vehicle/documents';
import Cloud from '@mui/icons-material/CloudUpload';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';

const useListVehicles = query(VEHICLES_QUERY, [
  'id',
  'image',
  'brand.name',
  'model.name',
  'capacity',
  'modelId',
  'brandId',
  'registrationNumber',
]);
const useListmodels = query(MODELS_QUERY, ['id', 'name']);
const useListBrands = query(BRANDS_QUERY, ['id', 'name']);

const updatePaths = [
  'id',
  'image',
  'brand.name',
  'model.name',
  'capacity',
  'modelId',
  'brandId',
  'registrationNumber',
] satisfies (typeof VEHICLE_QUERY._paths)[];

interface VehicleFormProps
  extends CrudFormProps<typeof VEHICLE_QUERY, typeof updatePaths> {
  onSubmit: (values: typeof CREATE_VEHICLE_MUTATION._variables) => void;
}

const schema = zod.object({
  registrationNumber: zod.string(),
  brandId: zod.string(),
  capacity: zod.coerce.number().int(),
  modelId: zod.string(),
  image: zod.custom<File>(),
  courierId: zod.string(),
});

function VehicleForm({ onSubmit, isCreate, item }: VehicleFormProps) {
  const open = useContext(SnackBarContext);
  const { data: listVehicles } = useListVehicles({
    fetchPolicy: 'network-only',
  });
  const { data: listModels } = useListmodels({
    fetchPolicy: 'network-only',
  });
  const { data: listBrands } = useListBrands({
    fetchPolicy: 'network-only',
  });

  const [previewFile, setPreview] = useState<string>('');

  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      registrationNumber: '',
      brandId: '',
      modelId: '',
      capacity: 0,
      courierId: '',
      image: {} as File,
    },
    resolver: zodResolver(schema),
  });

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
        setValue('image', files[0]);
      }
    }
  };

  useEffect(() => {
    if (item) {
      reset({
        registrationNumber: item.registrationNumber,
        modelId: item.modelId,
        brandId: item.brandId,
        capacity: item.capacity,
      });
      setPreview(item.image);
    }
  }, [item, reset, setPreview]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (e) => {
        console.log(e);

        open({ message: 'Donnés invalides', severity: 'error' });
      })}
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
        {isCreate ? 'Ajouter une véhicule' : 'Modifier une véhicule'}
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
          name="registrationNumber"
          label="registrationNumber"
          style={{ width: '100%' }}
        />
        <TextField
          control={control}
          type="number"
          name="capacity"
          label="Capcité"
          style={{ width: '100%' }}
        />
        <FormControl fullWidth style={{ width: '100%' }}>
          <Autocomplete
            name="brandId"
            label="brand"
            variant="outlined"
            control={control}
            fullWidth={true}
            api={useListBrands}
          />
        </FormControl>
        <FormControl fullWidth style={{ width: '100%' }}>
          <Autocomplete
            name="modelId"
            label="model"
            variant="outlined"
            control={control}
            fullWidth={true}
            api={useListmodels}
          />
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
          backgroundColor: '#1519271C',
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
  List: VEHICLES_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    {
      title: 'RegistrationNumber',
      key: 'registrationNumber',
      dataIndex: 'registrationNumber',
    },
    {
      title: 'Capacité en Kg',
      key: 'capacity',
      dataIndex: 'capacity',
    },
    {
      title: 'Brand',
      render: (item) => {
        return item.brand.name;
      },
    },
    {
      title: 'Model',
      render: (item) => {
        return item.model.name;
      },
    },
    {
      title: 'Model',
      render: (item) => {
        return <img src={item.image} alt="img" width={150} height={100} />;
      },
    },
  ],
  Delete: DELETE_VEHICLE_MUTATION,
  Update: UPDATE_VEHICLE_MUTATION,
  Create: CREATE_VEHICLE_MUTATION,
  Get: VEHICLE_QUERY,
  Form: VehicleForm as any,
  paths: [
    'id',
    'registrationNumber',
    'image',
    'capacity',
    'brand.name',
    'model.name',
  ],
  updatePaths,
});

export default function VehicleDetails() {
  return <Crud />;
}
