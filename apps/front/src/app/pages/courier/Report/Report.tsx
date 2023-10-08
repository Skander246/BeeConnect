import { useContext, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import zod from 'zod';

import Select from '@components/inputs/Select';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import Modal from '@components/layout/Modal';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { ViewComponentProps } from '@components/ui/Crud/View';
import { zodResolver } from '@hookform/resolvers/zod';
import { lazyQuery, query } from '@libs/graphql';
import 'react-vertical-timeline-component/style.min.css';
import {
  CREATE_REPORT_MUTATION,
  REPORTS_QUERY,
  REPORT_QUERY,
  DELETE_REPORT_MUTATION,
} from '@libs/requests/report/documents';
import { REPORT_CATEGORIES_QUERY } from '@libs/requests/reportCategory/documents';
import { REPORT_TYPES_QUERY } from '@libs/requests/reportType/documents';

const viewPaths = [
  'id',
  'reportTypeId',
  'reportType.id',
  'reportType.title',
  'reportType.categoryId',
  'reportType.category.title',
  'content',
  'company.commercialName',
  'courier.user.username',
  'status',
] satisfies (typeof REPORT_QUERY._paths)[];

const useListReportTypes = lazyQuery(REPORT_TYPES_QUERY, [
  'id',
  'categoryId',
  'title',
  'icon',
]);
const useListCategory = query(REPORT_CATEGORIES_QUERY, ['id', 'title', 'icon']);

const updatePaths = [
  'content',
  'reportTypeId',
  'reportType.categoryId',
  'status',
] satisfies (typeof REPORT_QUERY._paths)[];
interface Sub {
  id: string;
  title: string;
  categoryId: string;
  icon: string;
}
interface ReportFormProps
  extends CrudFormProps<typeof REPORT_QUERY, typeof updatePaths> {
  onSubmit: (values: { content: string; reportTypeId: string }) => void;
}
type CatType = 'Account' | 'Payments' | 'Technical';

const schema = zod.object({
  content: zod.string(),
  reportTypeId: zod.string(),
});

function ReportForm({ onSubmit, isCreate, item }: ReportFormProps) {
  const open = useContext(SnackBarContext);

  const { data: listCategories } = useListCategory({
    fetchPolicy: 'network-only',
  });
  const [callTypes, stateTypes] = useListReportTypes({
    fetchPolicy: 'network-only',
  });
  const { handleSubmit, reset, control, setValue } = useForm({
    defaultValues: {
      content: '',
      reportTypeId: '',
      category: '',
    },
    resolver: zodResolver(schema),
  });
  const [selectedCat, setSelectedCat] = useState<CatType>('Account');
  const [selectedSubCat, setSelectedSubCat] = useState<Sub | null>(null);
  const [step, setStep] = useState<number>(1);

  useEffect(() => {
    if (item) {
      reset({
        reportTypeId: item.reportTypeId,
        category: item.reportType.categoryId,
      });
    }
  }, [item, reset]);
  useEffect(() => {
    if (listCategories?.reportCategories.data.length) {
      const data = listCategories?.reportCategories.data;
      setSelectedCat(data[0].title as CatType);
      callTypes({
        variables: {
          categoryId: data[0].id,
        },
      });
    }
  }, [listCategories?.reportCategories.data]);

  useEffect(() => {
    if (selectedCat) {
      const categoryId = listCategories?.reportCategories.data.find(
        (c) => c.title === selectedCat,
      );
      if (categoryId) {
        callTypes({
          variables: {
            categoryId: categoryId.id,
          },
        });
      }
    }
  }, [selectedCat]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () =>
        open({ message: 'Donnés invalides', severity: 'error' }),
      )}
      css={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '30px',
      }}
    >
      <h2
        css={{
          marginBottom: '4px',
          textAlign: 'center',
          fontWeight: 'bold',
          fontSize: '2xl',
        }}
      >
        {isCreate
          ? 'Ajouter une de réclamation '
          : 'Modifier une de réclamation'}
      </h2>
      <VerticalTimeline layout="1-column-left">
        <VerticalTimelineElement
          className='className="vertical-timeline-element--work'
          css={{
            background: 'transparent',
            color: '#151927',
            boxShadow: 'none',
            paddingTop: 0,
            textAlign: 'left',
          }}
          contentArrowStyle={{ borderRight: 0 }}
          iconStyle={{
            background: 'rgb(251, 109, 17)',
            color: '#fff',
            height: step === 1 ? '40px' : '20px',
            width: step === 1 ? '40px' : '20px',
            translate: step === 1 ? 'none' : '50%',
          }}
          iconOnClick={() => setStep(1)}
          position="right"
        >
          {step === 1 ? (
            <div>
              <h2
                css={{
                  fontWeight: 'bold',
                  marginBottom: '4px',
                  textAlign: 'left',
                }}
              >
                What can we help you with?
              </h2>
              <h6
                css={{
                  marginBottom: '8px',
                  textAlign: 'left',
                  fontSize: 'base',
                }}
              >
                Select a category below to find a solution:
              </h6>
              <div
                css={{ display: 'flex', flexDirection: 'row', width: '100%' }}
              >
                <div css={{ display: 'flex' }}>
                  <div>
                    {listCategories?.reportCategories.data.map((category) => (
                      <div
                        css={{
                          backgroundColor:
                            selectedCat !== category.title
                              ? '#fb6d11'
                              : '#151927',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          padding: '20px',
                          width: '150px',
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          setSelectedCat(category.title as CatType)
                        }
                      >
                        <img
                          alt="i"
                          src={category.icon}
                          width={28}
                          height={28}
                        />
                        <span
                          css={{
                            marginTop: 0,
                            marginLeft: '4px',
                            color: 'white',
                          }}
                        >
                          {category.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  css={{
                    display: 'flex',
                    flex: 1,
                    padding: '20px',
                    borderTop: '1px solid#151927',
                    borderBottom: '1px solid #151927',
                    borderRight: '1px solid #151927',
                  }}
                >
                  {stateTypes.data?.reportTypes.data?.map((sub) => (
                    <div
                      css={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: '135px',
                        height: '100px',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        background: '#151927',

                        cursor: 'pointer',
                        borderRadius: '10px',
                        margin: '12px',
                      }}
                      onClick={() => {
                        setStep(2);
                        setSelectedSubCat(sub);
                        setValue('reportTypeId', sub.id);
                      }}
                    >
                      <img alt="i" src={sub.icon} width={28} height={28} />

                      <span
                        css={{
                          color: 'white',
                          textAlign: 'center',
                          fontSize: '14px',
                        }}
                      >
                        {sub.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <h3
              css={{
                textAlign: 'left',
                verticalAlign: 'middle',
                marginBottom: '0',
                display: 'flex',
                alignItems: 'center',
              }}
            >{`${selectedCat} > ${selectedSubCat?.title}`}</h3>
          )}
        </VerticalTimelineElement>
        {step === 2 && (
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            css={{
              background: 'transparent',
              color: '#151927',
              boxShadow: 'none',
              paddingTop: 0,
              width: '100%',
            }}
            contentArrowStyle={{ borderRight: 0 }}
            iconStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
            position="right"
          >
            <div>
              <h2
                className="vertical-timeline-element-title"
                css={{
                  marginBottom: '5px',
                  textAlign: 'left',
                }}
              >
                Tell us about the issue
              </h2>
              <div css={{ width: '100%' }}>
                <TextField
                  color="primary"
                  label="Message"
                  control={control}
                  name="content"
                  type="text"
                  multiline={true}
                  rows={5}
                  css={{ width: '100%' }}
                />
              </div>
            </div>
            <div css={{ marginTop: '8px' }}>
              <Submit color="primary" type="submit" variant="contained">
                Soumettre
              </Submit>
            </div>
          </VerticalTimelineElement>
        )}
      </VerticalTimeline>
    </form>
  );
}

const Crud = makeCrud({
  List: REPORTS_QUERY,
  headers: [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Category', render: (item) => item.reportType.category.title },
    { title: 'Type', render: (item) => item.reportType.title },
    { title: 'Status', render: (item) => item.status },
    { title: 'Message', render: (item) => item.content },
  ],
  Create: CREATE_REPORT_MUTATION,
  Delete: DELETE_REPORT_MUTATION,
  Get: REPORT_QUERY,
  CreateForm: ReportForm,
  paths: [
    'id',
    'reportType.title',
    'reportType.category.title',
    'status',
    'content',
  ],
  updatePaths,
  viewPaths,
});

export default function Reports() {
  return <Crud formVariant="page" />;
}
