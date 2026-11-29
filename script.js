
const menuButton=document.querySelector('.menu');
if(menuButton){menuButton.addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));}
const phone='919419698373'; // WhatsApp number: 9419698373 with India country code

document.querySelectorAll('[data-whatsapp]').forEach(el=>{
  el.addEventListener('click',()=>{
    const form=document.querySelector('#quoteForm');
    if(form){
      const data=new FormData(form);
      const lines=[
        'Hello Manu Verma, I would like an insurance quote.',
        'Name: '+(data.get('name')||'Not provided'),
        'Mobile: '+(data.get('mobile')||'Not provided'),
        'Insurance type: '+(data.get('type')||'Not selected'),
        'Vehicle details / requirement: '+(data.get('details')||'Not provided')
      ];
      window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(lines.join('\\n')),'_blank');
    }else{
      window.open('https://wa.me/'+phone+'?text='+encodeURIComponent('Hello Manu Verma, I would like to know more about insurance.'),'_blank');
    }
  });
});

// Current location is requested only after the visitor presses the location button.
// Coordinates are not saved by this website; the visitor can choose whether to share them.
const locationButton=document.querySelector('#shareLocation');
if(locationButton){
  locationButton.addEventListener('click',()=>{
    const status=document.querySelector('#locationStatus');
    if(!navigator.geolocation){
      status.textContent='Location is not supported by this browser. You can share your area or PIN code on WhatsApp instead.';
      return;
    }
    status.textContent='Requesting your permission to access location…';
    navigator.geolocation.getCurrentPosition(position=>{
      const lat=position.coords.latitude;
      const lon=position.coords.longitude;
      const mapLink='https://www.google.com/maps?q='+lat+','+lon;
      const message='Hello Manu Verma, I am enquiring about insurance. My current location is: '+mapLink;
      status.textContent='Location found. WhatsApp will open so you can review and choose whether to send it.';
      window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(message),'_blank','noopener');
    },error=>{
      if(error.code===error.PERMISSION_DENIED){
        status.textContent='Location permission was not granted. You can enable it in your browser settings or share your area manually.';
      }else if(error.code===error.TIMEOUT){
        status.textContent='Location request timed out. Please try again or share your area manually.';
      }else{
        status.textContent='Could not get your location. Please try again or share your area manually.';
      }
    },{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
  });
}
