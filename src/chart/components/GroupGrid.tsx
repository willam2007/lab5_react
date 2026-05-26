import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import Container from '@mui/material/Container';
import { tGroup } from '../groupdata';

type GroupProps = {
  data: tGroup;
};

const columns: GridColDef[] = [
  { field: 'Группа', headerName: 'Группа', flex: 1 },
  { field: 'Минимальная высота', flex: 1 },
  { field: 'Максимальная высота', flex: 1 },
  { field: 'Средняя высота', flex: 1 },
];

function GroupGrid({ data }: GroupProps) {
  return (
    <Container maxWidth="lg" sx={{ height: '500px', mt: '20px' }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={data}
        columns={columns}
        showToolbar
      />
    </Container>
  );
}

export default GroupGrid;
