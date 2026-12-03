import { usePlants } from '../context/plantContextRef';
import EditPlantModal from './EditPlantModal';
import Navbar from './Navbar';
import PlantForm from './PlantForm';
import PlantList from './PlantList';
import PlantStats from './PlantStats';
import SettingsPanel from './SettingsPanel';
import Sidebar from './Sidebar';
import WateringHistory from './WateringHistory';

function Dashboard() {
  const { activeNav } = usePlants();

  return (
    <div className="min-h-screen flex bg-surface pb-24">
      <Sidebar />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="flex-1 px-gutter-md sm:px-gutter-lg py-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-section">
          {activeNav === 'dashboard' && (
            <>
              <PlantStats />

              {/* My Plants + Add New Plant Split / Grid */}
              <div
                id="section-workspace"
                className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start"
              >
                <div className="xl:col-span-8">
                  <PlantList />
                </div>
                <div className="xl:col-span-4 xl:sticky xl:top-24">
                  <PlantForm />
                </div>
              </div>

              <WateringHistory />
            </>
          )}

          {activeNav === 'plants' && (
            <>
              <PlantStats />
              <PlantList />
            </>
          )}

          {activeNav === 'add-plant' && (
            <div className="max-w-xl w-full mx-auto">
              <PlantForm />
            </div>
          )}

          {activeNav === 'history' && <WateringHistory />}

          {activeNav === 'settings' && <SettingsPanel />}
        </main>
      </div>

      <EditPlantModal />
    </div>
  );
}

export default Dashboard;
