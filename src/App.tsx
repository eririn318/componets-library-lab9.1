import Section from './components/Section'
import Button from './components/Button'
import AlertBox from './components/AlertBox'
import UserProfileCard from './components/UserProfileCard'
import ProductDisplay from './components/ProductDisplay'
import './App.css'

const user = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Software Engineer',
  avatarUrl: 'https://media.istockphoto.com/id/2149530993/photo/digital-human-head-concept-for-ai-metaverse-and-facial-recognition-technology.webp?a=1&b=1&s=612x612&w=0&k=20&c=nyP4c-s5cSZy1nv1K0xn1ynC-Xuc1sY4Y29ZQqcrztA='
}

const product = {
  id: '1',
  name: 'Wireless Headphones',
  price: 199.99,
  description: 'High-quality wireless headphones with noise cancellation.',
  inStock: true,
  imageUrl: 'https://images.unsplash.com/photo-1545127398-14699f92334b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aGVhZHBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900'
};

function App() {
  return (
    <main className="bg-stone-500 text-white p-5">
      <h1 className="text-4xl">
        Components Library
      </h1>
      <Section title = 'Section 1' >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Error assumenda consequuntur corporis modi suscipit porro nemo fuga? Voluptatum repudiandae, distinctio neque suscipit officia, veritatis totam, voluptate placeat cum necessitatibus ad!
      </Section>

      <Section title='Section 2'>
        <h3>Subheader</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia sequi dolorum ullam natus. Temporibus harum id facere neque ea deserunt, doloremque dolorum! Ullam maxime, velit eum doloremque at facilis voluptatum?</p>
      </Section>

      <Section title="Buttons">
        <div className='grid grid-cols-4 bg-blue-500'>
        <Button text="Click me!"/>
        <Button text='Submit' type='submit' onClick={() => console.log('Submit')}/>
        <Button text='Reset' type='reset' onClick={() => console.log('Reset')}/>
        <Button text='Disabled' type='reset' disabled={false} onClick={() => console.log('Disabled')}/>
          </div>
      </Section>

      <AlertBox
        type="success"
        message="Your profile has been updated sucessfully!"
        onClose={() => alert('Alert closed')}
        // it was void, now when you click x close button, show alert says 'Alert closed'
        >
             {/* {children} below */}
        <p>&#9996;</p>
     </AlertBox>
   
     <div className="w-sm max-w-lg text-center bg-white  rounded-xl  p-6">
     
     <UserProfileCard
      user={user}
      showEmail={true}
      showRole={true}
      onEdit={(userId) => alert(`Editing user ${userId}`)}
       >
        <div className="w-full text-center text-gray-500">
          Last login: 2 hours ago
        </div>
     </UserProfileCard>
      
     </div>
  
    <div className="w-sm max-w-lg text-center bg-white  rounded-xl  p-6">
     <ProductDisplay 
     product={product}
     showDescription={true}
     showStockStatus={true}
     onAddToCart={(productId) => alert(`Added product ${productId} to cart`)}
     >
      <div className="text-gray-500">
        Free shipping available
      </div>
     </ProductDisplay>
    
     </div>
      </main>
  )
}

export default App;

// import Button from './components/Button';
// import Section from './components/Section';


// function App() {
//   return (
//     <main className='bg-stone-900 text-white h-screen p-5'>
//       <h1 className='text-4xl'>Components Library</h1>

//       <Section title='Section 1'>
//           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, eius explicabo eligendi corporis id magnam quas quaerat voluptates similique accusantium distinctio quibusdam, fuga blanditiis praesentium. Laborum molestias iste asperiores error.
//           </p>
//       </Section>

//       <Section title='Section 2'>
//         <h3>Subheader</h3>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos et, saepe voluptatibus, recusandae exercitationem impedit unde expedita error magni nam molestias minus at nisi sequi quaerat excepturi necessitatibus eius quam?
//         </p>
//       </Section>


//       <Section title="Buttons">
//         <div className='grid grid-cols-4'>

//         <Button text='Click me!'/>

//         <Button text='Submit' type='submit' onClick={() => console.log('Submit')}/>

//         <Button text='Reset' type='reset' onClick={() => console.log('Reset')}/>

//         <Button text='Disabled' type='reset' disabled={true} onClick={() => console.log('Disabled')}/>

//         </div>
//       </Section>


//     </main>
//   )
// }


// export default App;