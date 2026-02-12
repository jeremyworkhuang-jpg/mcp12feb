
document.addEventListener('DOMContentLoaded', () => {
    // Highlight active navigation link
    const navLinks = document.querySelectorAll('nav a');
    const currentPath = window.location.pathname.split('/').pop();
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    const createListingForm = document.getElementById('create-listing-form');
    const donationListingsContainer = document.querySelector('.donation-listings');

    // Create Donation Listing
    if (createListingForm) {
        createListingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = auth.currentUser;
            if (!user) {
                alert('You must be logged in to create a listing.');
                return;
            }

            const itemName = createListingForm['item-name'].value;
            const description = createListingForm['description'].value;
            const quantity = createListingForm['quantity'].value;
            const imageFile = createListingForm['image'].files[0];

            const createListing = (imageUrl = '') => {
                db.collection('donations').add({
                    donorId: user.uid,
                    itemName,
                    description,
                    quantity: parseInt(quantity),
                    imageUrl,
                    status: 'available',
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                }).then(() => {
                    alert('Listing created successfully!');
                    createListingForm.reset();
                    window.location.href = 'find-donations.html';
                }).catch(error => {
                    alert(`Error: ${error.message}`);
                });
            };

            if (imageFile) {
                const storageRef = storage.ref(`donations/${user.uid}/${imageFile.name}`);
                storageRef.put(imageFile).then(snapshot => {
                    snapshot.ref.getDownloadURL().then(downloadURL => {
                        createListing(downloadURL);
                    });
                });
            } else {
                createListing();
            }
        });
    }

    // Display Donation Listings
    if (donationListingsContainer) {
        db.collection('donations').where('status', '==', 'available').orderBy('createdAt', 'desc').get().then(snapshot => {
            if (snapshot.empty) {
                donationListingsContainer.innerHTML = '<p>No donations available at the moment.</p>';
                return;
            }
            let listingsHtml = '';
            snapshot.forEach(doc => {
                const donation = doc.data();
                listingsHtml += `
                    <div class="donation-listing" data-id="${doc.id}">
                        <img src="${donation.imageUrl || 'https://via.placeholder.com/300'}" alt="${donation.itemName}">
                        <div class="listing-details">
                            <h3>${donation.itemName}</h3>
                            <p>${donation.description}</p>
                            <p>Quantity: ${donation.quantity}</p>
                            <button class="cta-button request-donation">Request Donation</button>
                        </div>
                    </div>
                `;
            });
            donationListingsContainer.innerHTML = listingsHtml;
        });
    }

    // Impact Dashboard Chart
    const chartCanvas = document.getElementById('donations-by-category-chart');
    if (chartCanvas) {
        new Chart(chartCanvas, {
            type: 'bar',
            data: {
                labels: ['Food', 'Clothing', 'Electronics', 'Furniture', 'Books'],
                datasets: [{
                    label: 'Donations by Category',
                    data: [12, 19, 3, 5, 2],
                    backgroundColor: 'rgba(0, 123, 255, 0.5)',
                    borderColor: 'rgba(0, 123, 255, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
});
