import React from 'react';
import StudentCard from './components/StudentCard';
import EmojiCounter from './components/EmojiCounter';
import SignupForm from './components/SignupForm';
import TodoApp from './components/TodoApp';
import { Header, Sidebar, Main, Footer } from './components/layout/Layout';
import ProductCard from './components/ProductCard';
import FakeStoreViewer from './components/FakeStoreViewer';
import JokeGenerator from './components/JokeGenerator';

function App() {
  const students = [
    { id: 1, name: "Alice Johnson", rollNumber: "101", batch: "2023", favoriteLanguage: "JavaScript" },
    { id: 2, name: "Bob Smith", rollNumber: "102", batch: "2023", favoriteLanguage: "Python" },
    { id: 3, name: "Charlie Brown", rollNumber: "103", batch: "2024", favoriteLanguage: "C++" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">React Revision Tasks</h1>
        <p className="text-gray-500">Practical Assignment by Sir Talal Ahmed</p>
      </header>

      <div className="max-w-6xl mx-auto space-y-16">

        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">1</span>
            <h2 className="text-2xl font-bold text-gray-800">Student Cards (Props & Composition)</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {students.map(student => (
              <StudentCard
                key={student.id}
                name={student.name}
                rollNumber={student.rollNumber}
                batch={student.batch}
                favoriteLanguage={student.favoriteLanguage}
              />
            ))}
            <StudentCard
              name="Dark Mode User"
              rollNumber="007"
              batch="Night Batch"
              favoriteLanguage="Rust"
              theme="dark"
            />
          </div>
        </section>

      
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">2</span>
            <h2 className="text-2xl font-bold text-gray-800">Emoji Counter (State & Events)</h2>
          </div>

          <div className="flex justify-center">
            <EmojiCounter />
          </div>
        </section>


        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">3</span>
            <h2 className="text-2xl font-bold text-gray-800">Forms & State Management</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <SignupForm />
            <TodoApp />
          </div>
        </section>


        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">4</span>
            <h2 className="text-2xl font-bold text-gray-800">Composition & Reusability</h2>
          </div>

          <div className="border rounded-xl overflow-hidden shadow-sm h-96 flex flex-col mb-8 bg-white">
            {/* Mini Layout Demo */}
            <Header>
              <div className="flex items-center justify-between w-full">
                <span className="font-bold text-indigo-600">Mini App</span>
                <nav className="flex gap-4 text-sm text-gray-600">
                  <span className="cursor-pointer hover:text-indigo-600">Home</span>
                  <span className="cursor-pointer hover:text-indigo-600">Profile</span>
                </nav>
              </div>
            </Header>
            <div className="flex flex-1 overflow-hidden">
              <Sidebar>
                <div className="space-y-2 text-sm opacity-80">
                  <div className="p-2 bg-slate-700 rounded cursor-pointer">Dashboard</div>
                  <div className="p-2 hover:bg-slate-700/50 rounded transition cursor-pointer">Settings</div>
                  <div className="p-2 hover:bg-slate-700/50 rounded transition cursor-pointer">Messages</div>
                </div>
              </Sidebar>
              <Main>
                <h3 className="text-xl font-bold mb-4">Product Showcase</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ProductCard
                    title="Premium Headphones"
                    price={299}
                    inStock={true}
                    image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
                  />
                  <ProductCard
                    title="Mechanical Keyboard"
                    price={159}
                    inStock={false}
                    image="https://images.unsplash.com/photo-1587829741301-dc798b91a603?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2V5Ym9hcmR8ZW58MHx8MHx8fDA%3D"
                  />
                </div>
              </Main>
            </div>
            <Footer>
              <span className="text-xs">© 2024 Layout Demo Component</span>
            </Footer>
          </div>
        </section>

  
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold">5</span>
            <h2 className="text-2xl font-bold text-gray-800">Effects & Data Fetching</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
         
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg mb-4 text-gray-700 flex items-center justify-between">
                Fake Store Products
                <span className="text-xs font-normal px-2 py-1 bg-gray-100 rounded text-gray-500">useEffect + Fetch</span>
              </h3>
              <FakeStoreViewer />
            </div>

      
            <div className="h-full">
              <JokeGenerator />
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-16 text-center text-gray-400 text-sm border-t pt-8">
        Built for React Revision Task
      </footer>
    </div>
  );
}

export default App;
