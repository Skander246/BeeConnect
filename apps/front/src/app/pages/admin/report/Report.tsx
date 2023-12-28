import TableAction from '@components/data-display/TableAction';
import makeCrud from '@components/ui/Crud/Crud';
import {
  DELETE_REPORT_MUTATION,
  REPORT_QUERY,
  ALLREPORTS_QUERY,
} from '@libs/requests/report/documents';

const updatePaths = [
  'id',
  'reportType.title',
  'content',
  'company.commercialName',
  'courier.firstName',
  'courier.lastName',
] satisfies (typeof REPORT_QUERY)['_paths'][];

const Crud = makeCrud({
  List: ALLREPORTS_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Content', key: 'content', dataIndex: 'content' },
    {
      title: 'Envoyer par',
      render: (item) => {
        return item.courier?.firstName + ' ' + item.courier?.lastName;
      },
    },
    {
      title: 'Type de réclamation',
      render: (item) => {
        return item.reportType.title;
      },
    },
  ],

  Get: REPORT_QUERY,
  paths: [
    'id',
    'content',
    'company.commercialName',
    'courier.firstName',
    'courier.lastName',
    'reportType.title',
  ],
  Delete: DELETE_REPORT_MUTATION,
  updatePaths,
});

export default function ReportPage() {
  return (
    <Crud
      formVariant="page"
      renderTableActions={(item) => (
        <div>
          <TableAction
            key={item.id}
            variant="validate"
            title="Approver cette récalmation"
          />

          <TableAction
            key={item.id}
            variant="delete"
            title="Approver cette récalmation"
          />
        </div>
      )}
    />
  );
}
