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
  ],

  Get: REPORT_QUERY,
  paths: ['id', 'content'],
  Delete: DELETE_REPORT_MUTATION,
  updatePaths,
});

export default function ReportPage() {
  return <Crud formVariant="page" />;
}
