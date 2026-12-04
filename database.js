// In-built Database using LocalStorage
class Database {
    constructor() {
        this.initializeDatabase();
    }

    initializeDatabase() {
        if (!localStorage.getItem('kushamba_initialized')) {
            this.setupDefaultData();
            localStorage.setItem('kushamba_initialized', 'true');
        }
    }

    setupDefaultData() {
        // Locked company bank account (controlled strictly by Admin)
        const bankAccount = {
            accountName: "KUSHAMBA Property Solutions",
            bankName: "Bank Windhoek",
            accountNumber: "8012345678",
            branchCode: "483772"
        };
        this.set('bankAccount', bankAccount);

        // Sample verified properties in Windhoek
        const properties = [
            {
                id: 'prop-001',
                title: 'Modern 2 Bedroom Flat',
                type: 'apartment',
                listingType: 'rent',
                price: 4500,
                deposit: 4500,
                adminFee: 250,
                location: 'Klein Windhoek',
                suburb: 'Klein Windhoek',
                street: 'Omulunga Street',
                unitNumber: 'Unit 4B, Aloe Court',
                nearbyHubs: '5 min to CBD • 12 min to NUST',
                bedrooms: 2,
                bathrooms: 1,
                parking: 1,
                size: '75 sqm',
                description: 'Spacious and modern flat in a secure complex with 24/7 guard control. Perfect for couples or young professionals.',
                amenities: ['parking', 'wifi', 'garden', 'security'],
                utilities: {
                    electricity: 'Prepaid',
                    water: 'Included in Rent',
                    municipal: 450
                },
                images: [
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
                    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
                ],
                agentId: 'agent-001',
                status: 'available',
                verified: true,
                createdAt: new Date().toISOString(),
                coordinates: { lat: -22.5609, lng: 17.0658 }
            },
            {
                id: 'prop-002',
                title: '3 Bedroom Family House with Pool',
                type: 'house',
                listingType: 'rent',
                price: 8500,
                deposit: 8500,
                adminFee: 350,
                location: 'Ludwigsdorf',
                suburb: 'Ludwigsdorf',
                street: 'Gladiola Street',
                unitNumber: 'Erf 118',
                nearbyHubs: '8 min to CBD • 10 min to Maerua Mall',
                bedrooms: 3,
                bathrooms: 2,
                parking: 2,
                size: '180 sqm',
                description: 'Beautiful family home with swimming pool, shaded entertainment lapa, and electric fencing in a quiet cul-de-sac.',
                amenities: ['parking', 'wifi', 'pool', 'garden', 'security'],
                utilities: {
                    electricity: 'Prepaid',
                    water: 'Municipal Billed',
                    municipal: 850
                },
                images: [
                    'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
                    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
                    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
                ],
                agentId: 'agent-001',
                status: 'available',
                verified: true,
                createdAt: new Date().toISOString(),
                coordinates: { lat: -22.5755, lng: 17.0834 }
            },
            {
                id: 'prop-003',
                title: 'Bachelor Room near NUST',
                type: 'room',
                listingType: 'rent',
                price: 2800,
                deposit: 2800,
                adminFee: 0,
                location: 'Pioneerspark',
                suburb: 'Pioneerspark',
                street: 'Coetzee Street',
                unitNumber: 'Room 2, Back Courtyard',
                nearbyHubs: '6 min to NUST • 9 min to UNAM',
                bedrooms: 1,
                bathrooms: 1,
                parking: 1,
                size: '25 sqm',
                description: 'Clean, private-entrance bachelor room with en-suite shower, fast Wi-Fi, and secure shaded parking.',
                amenities: ['parking', 'wifi', 'garden'],
                utilities: {
                    electricity: 'Included in Rent',
                    water: 'Included in Rent',
                    municipal: 0
                },
                images: [
                    'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800',
                    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
                ],
                agentId: 'agent-002',
                status: 'available',
                verified: true,
                createdAt: new Date().toISOString(),
                coordinates: { lat: -22.5543, lng: 17.0789 }
            },
            {
                id: 'prop-004',
                title: 'Luxury 4 Bedroom Solar Villa',
                type: 'house',
                listingType: 'sale',
                price: 2850000,
                deposit: 285000,
                adminFee: 0,
                location: 'Ludwigsdorf',
                suburb: 'Ludwigsdorf',
                street: 'Olof Palme Street',
                unitNumber: 'Erf 402',
                nearbyHubs: '9 min to CBD • 7 min to St. Pauls College',
                bedrooms: 4,
                bathrooms: 3,
                parking: 3,
                size: '320 sqm',
                description: 'Architectural 4-bedroom residence for sale featuring full off-grid solar inverter backup, borehole water tank, and heated pool.',
                amenities: ['parking', 'wifi', 'pool', 'garden', 'security', 'solar'],
                utilities: {
                    electricity: 'Full Solar Backup',
                    water: 'Borehole + Municipal',
                    municipal: 1200
                },
                images: [
                    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
                ],
                agentId: 'agent-001',
                status: 'available',
                verified: true,
                createdAt: new Date().toISOString(),
                coordinates: { lat: -22.5712, lng: 17.0921 }
            },
            {
                id: 'prop-005',
                title: 'Cozy 1 Bedroom Apartment',
                type: 'apartment',
                listingType: 'rent',
                price: 3800,
                deposit: 3800,
                adminFee: 200,
                location: 'Eros',
                suburb: 'Eros',
                street: 'Nelson Mandela Avenue',
                unitNumber: 'Flat 12, Eros View',
                nearbyHubs: '4 min to Medi-Clinic • 6 min to CBD',
                bedrooms: 1,
                bathrooms: 1,
                parking: 1,
                size: '55 sqm',
                description: 'Lock-up-and-go 1-bedroom apartment close to Eros Shopping Centre and medical facilities.',
                amenities: ['parking', 'wifi', 'security'],
                utilities: {
                    electricity: 'Prepaid',
                    water: 'Included in Rent',
                    municipal: 350
                },
                images: [
                    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
                ],
                agentId: 'agent-002',
                status: 'available',
                verified: true,
                createdAt: new Date().toISOString(),
                coordinates: { lat: -22.5623, lng: 17.0845 }
            },
            {
                id: 'prop-006',
                title: '2 Bedroom House near Katutura Hospital',
                type: 'house',
                listingType: 'rent',
                price: 4200,
                deposit: 4200,
                adminFee: 0,
                location: 'Hakahana',
                suburb: 'Hakahana',
                street: 'Omulunga Street',
                unitNumber: 'Erf 884',
                nearbyHubs: '7 min to Katutura Intermediate Hospital • 14 min to NUST',
                bedrooms: 2,
                bathrooms: 1,
                parking: 2,
                size: '70 sqm',
                description: 'Neatly tiled 2-bedroom standalone house with boundary wall, lockable gate, and prepaid electricity meter.',
                amenities: ['parking', 'security', 'garden'],
                utilities: {
                    electricity: 'Prepaid',
                    water: 'Municipal Billed',
                    municipal: 300
                },
                images: [
                    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
                ],
                agentId: 'agent-002',
                status: 'available',
                verified: true,
                createdAt: new Date().toISOString(),
                coordinates: { lat: -22.5180, lng: 17.0420 }
            }
        ];
        this.set('properties', properties);

        // Demo accounts
        const users = [
            {
                id: 'user-001',
                email: 'admin@kushamba.com',
                password: 'admin123',
                role: 'admin',
                firstName: 'Platform',
                lastName: 'Admin',
                phone: '+264811234567',
                verified: true,
                accountStatus: 'active',
                createdAt: new Date().toISOString()
            },
            {
                id: 'agent-001',
                email: 'agent1@kushamba.com',
                password: 'agent123',
                role: 'agent',
                firstName: 'John',
                lastName: 'Mwandingi',
                phone: '+264811234568',
                verified: true,
                accountStatus: 'active',
                neabNumber: 'NEAB-001',
                companyName: 'Windhoek Prime Realty',
                createdAt: new Date().toISOString()
            },
            {
                id: 'agent-002',
                email: 'agent2@kushamba.com',
                password: 'agent123',
                role: 'landlord',
                firstName: 'Sarah',
                lastName: 'Nghidipo',
                phone: '+264811234569',
                verified: true,
                accountStatus: 'active',
                createdAt: new Date().toISOString()
            },
            {
                id: 'seeker-001',
                email: 'seeker@kushamba.com',
                password: 'seeker123',
                role: 'seeker',
                firstName: 'David',
                lastName: 'Shikongo',
                phone: '+264811234570',
                verified: true,
                accountStatus: 'active',
                createdAt: new Date().toISOString()
            }
        ];
        this.set('users', users);

        this.set('viewings', []);
        this.set('applications', []);
        this.set('invoices', []);
        this.set('payments', []);
        this.set('complaints', []);
        this.set('activityLog', []);
        this.set('notifications', []);
        this.set('favorites', []);
    }

    get(collection) {
        const data = localStorage.getItem(`kushamba_${collection}`);
        return data ? JSON.parse(data) : null;
    }

    set(collection, data) {
        localStorage.setItem(`kushamba_${collection}`, JSON.stringify(data));
    }

    add(collection, item) {
        const items = this.get(collection) || [];
        items.push(item);
        this.set(collection, items);
        return item;
    }

    update(collection, id, updates) {
        const items = this.get(collection) || [];
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates };
            this.set(collection, items);
            return items[index];
        }
        return null;
    }

    delete(collection, id) {
        const items = this.get(collection) || [];
        this.set(collection, items.filter(item => item.id !== id));
        return true;
    }

    findById(collection, id) {
        const items = this.get(collection) || [];
        return items.find(item => item.id === id);
    }

    findBy(collection, criteria) {
        const items = this.get(collection) || [];
        return items.filter(item => {
            return Object.keys(criteria).every(key => {
                if (Array.isArray(criteria[key])) {
                    return criteria[key].includes(item[key]);
                }
                return item[key] === criteria[key];
            });
        });
    }

    generateId(prefix = 'id') {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
    }

    logActivity(actorId, action, target, details = {}) {
        const actorUser = this.findById('users', actorId);
        const log = {
            id: this.generateId('log'),
            actor: actorId,
            actorName: actorUser ? `${actorUser.firstName} ${actorUser.lastName} (${actorUser.role})` : actorId,
            action,
            target,
            details,
            timestamp: new Date().toISOString()
        };
        this.add('activityLog', log);
    }

    authenticate(email, password) {
        const users = this.get('users') || [];
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        if (user) {
            const { password: _, ...userWithoutPassword } = user;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
            this.logActivity(user.id, 'User Login', 'System', { email });
            return userWithoutPassword;
        }
        return null;
    }

    getCurrentUser() {
        const userData = localStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    }

    logout() {
        const user = this.getCurrentUser();
        if (user) {
            this.logActivity(user.id, 'User Logout', 'System');
        }
        localStorage.removeItem('currentUser');
    }

    register(userData) {
        const users = this.get('users') || [];
        if (users.find(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            return { error: 'Email already registered' };
        }
        if (!userData.idDocument) {
            return { error: 'ID document is required for all users' };
        }

        const newUser = {
            id: this.generateId('user'),
            ...userData,
            verified: false,
            documentsVerified: false,
            accountStatus: (userData.role === 'agent' || userData.role === 'landlord') ? 'pending_verification' : 'active',
            createdAt: new Date().toISOString()
        };

        this.add('users', newUser);
        this.logActivity(newUser.id, 'Account Registered', newUser.id, { role: userData.role });

        if (userData.role === 'agent' || userData.role === 'landlord') {
            const admins = this.findBy('users', { role: 'admin' });
            admins.forEach(admin => {
                this.createNotification(
                    admin.id,
                    'New Verification Required',
                    `${userData.role.toUpperCase()} ${userData.firstName} ${userData.lastName} uploaded ID for approval.`,
                    'warning'
                );
            });
        }

        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    createNotification(userId, title, message, type = 'info') {
        const notification = {
            id: this.generateId('notif'),
            userId,
            title,
            message,
            type,
            read: false,
            createdAt: new Date().toISOString()
        };
        this.add('notifications', notification);
        return notification;
    }

    getUserNotifications(userId, unreadOnly = false) {
        const notifications = this.findBy('notifications', { userId });
        const list = unreadOnly ? notifications.filter(n => !n.read) : notifications;
        return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    createProperty(propertyData, agentId) {
        const property = {
            id: this.generateId('prop'),
            ...propertyData,
            agentId,
            status: 'pending',
            verified: false,
            createdAt: new Date().toISOString()
        };
        this.add('properties', property);
        this.logActivity(agentId, 'Listing Submitted', property.id, { title: property.title });

        const admins = this.findBy('users', { role: 'admin' });
        admins.forEach(admin => {
            this.createNotification(
                admin.id,
                'New Property Listing',
                `"${property.title}" in ${property.suburb} awaits moderation.`,
                'info'
            );
        });

        return property;
    }

    scheduleViewing(propertyId, userId, dateTime, type = 'physical', message = '', emergencyContact = '') {
        const viewing = {
            id: this.generateId('view'),
            propertyId,
            userId,
            dateTime,
            type,
            message,
            emergencyContact,
            status: 'pending',
            safetyCheckedIn: false,
            safetyCompleted: false,
            createdAt: new Date().toISOString()
        };
        this.add('viewings', viewing);
        this.logActivity(userId, 'Viewing Scheduled', propertyId, { dateTime, type });

        const property = this.findById('properties', propertyId);
        if (property) {
            this.createNotification(
                property.agentId,
                'New Viewing Request',
                `Viewing requested for ${property.title} (${type})`,
                'info'
            );
        }
        return viewing;
    }

    submitApplication(propertyId, userId, documents, coApplicant = '') {
        const application = {
            id: this.generateId('app'),
            propertyId,
            userId,
            documents,
            coApplicant,
            status: 'submitted',
            statusHistory: [{
                status: 'submitted',
                timestamp: new Date().toISOString()
            }],
            createdAt: new Date().toISOString()
        };
        this.add('applications', application);
        this.logActivity(userId, 'Application Submitted', propertyId, { coApplicant });

        const property = this.findById('properties', propertyId);
        if (property) {
            this.createNotification(
                property.agentId,
                'New Property Application',
                `New digital application received for ${property.title}`,
                'info'
            );
        }
        return application;
    }

    updateApplicationStatus(applicationId, newStatus, actorId = 'system') {
        const appRecord = this.findById('applications', applicationId);
        if (!appRecord) return null;

        const history = appRecord.statusHistory || [];
        history.push({ status: newStatus, timestamp: new Date().toISOString() });

        this.logActivity(actorId, 'Application Status Changed', applicationId, { status: newStatus });
        return this.update('applications', applicationId, {
            status: newStatus,
            statusHistory: history
        });
    }

    createInvoice(applicationId, userId, amount, purpose, dueDate) {
        const reference = `DEP-${Math.floor(1000 + Math.random() * 9000)}`;
        const invoice = {
            id: this.generateId('inv'),
            applicationId,
            userId,
            amount,
            purpose,
            reference,
            bankDetails: this.get('bankAccount'),
            status: 'pending',
            dueDate,
            createdAt: new Date().toISOString()
        };
        this.add('invoices', invoice);
        this.logActivity('system', 'Invoice Generated', invoice.id, { reference, amount });

        this.createNotification(
            userId,
            'Invoice Ready for EFT',
            `Reference ${reference} generated for N$ ${Number(amount).toLocaleString()}.`,
            'info'
        );
        return invoice;
    }

    async generateHash(file) {
        let buffer;
        if (file && typeof file.arrayBuffer === 'function') {
            buffer = await file.arrayBuffer();
        } else {
            buffer = new TextEncoder().encode(String(file || '')).buffer;
        }
        const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
        return Array.from(new Uint8Array(hashBuffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }

    async uploadPOP(invoiceId, userId, popFile) {
        const popHash = await this.generateHash(popFile);
        const existingPayments = this.get('payments') || [];
        const duplicate = existingPayments.find(p => p.popHash === popHash && p.status !== 'rejected');

        if (duplicate) {
            this.logActivity(userId, 'Duplicate POP Blocked', invoiceId, { duplicateId: duplicate.id, popHash });
            return { error: 'Duplicate Proof of Payment detected! This exact receipt file was already uploaded.' };
        }

        const invoice = this.findById('invoices', invoiceId);
        const payment = {
            id: this.generateId('pay'),
            invoiceId,
            reference: invoice ? invoice.reference : 'N/A',
            amount: invoice ? invoice.amount : 0,
            userId,
            popFileName: typeof popFile === 'string' ? popFile : popFile.name,
            popHash,
            status: 'awaiting_verification',
            uploadedAt: new Date().toISOString()
        };

        this.add('payments', payment);
        this.update('invoices', invoiceId, { status: 'awaiting_verification' });

        if (invoice && invoice.applicationId) {
            this.updateApplicationStatus(invoice.applicationId, 'pop_uploaded', userId);
        }

        this.logActivity(userId, 'POP Uploaded', invoiceId, { reference: payment.reference, popHash });

        const admins = this.findBy('users', { role: 'admin' });
        admins.forEach(admin => {
            this.createNotification(
                admin.id,
                'POP Awaiting Verification',
                `Ref ${payment.reference} (N$ ${Number(payment.amount).toLocaleString()}) uploaded.`,
                'warning'
            );
        });

        return payment;
    }

    verifyPayment(paymentId, adminId, approved, notes = '') {
        const payment = this.findById('payments', paymentId);
        if (!payment) return null;

        const newStatus = approved ? 'approved' : 'rejected';
        this.update('payments', paymentId, {
            status: newStatus,
            verifiedBy: adminId,
            verificationNotes: notes,
            verifiedAt: new Date().toISOString()
        });

        this.update('invoices', payment.invoiceId, {
            status: approved ? 'paid' : 'pending'
        });

        const invoice = this.findById('invoices', payment.invoiceId);
        if (invoice && invoice.applicationId) {
            this.updateApplicationStatus(invoice.applicationId, approved ? 'approved' : 'pop_rejected', adminId);
            const appRecord = this.findById('applications', invoice.applicationId);
            if (approved && appRecord) {
                const prop = this.findById('properties', appRecord.propertyId);
                if (prop) {
                    this.update('properties', prop.id, {
                        status: prop.listingType === 'sale' ? 'sold' : 'rented'
                    });
                }
            }
        }

        this.logActivity(adminId, approved ? 'Payment Approved' : 'Payment Rejected', paymentId, { reference: payment.reference, notes });

        this.createNotification(
            payment.userId,
            approved ? 'Payment Verified & Receipt Issued' : 'Payment Rejected',
            approved
                ? `Official receipt issued for Ref ${payment.reference} (N$ ${Number(payment.amount).toLocaleString()}).`
                : `Ref ${payment.reference} rejected: ${notes}`,
            approved ? 'success' : 'error'
        );

        return payment;
    }

    submitComplaint(userId, category, targetType, targetId, description) {
        const complaint = {
            id: this.generateId('comp'),
            userId,
            category,
            targetType,
            targetId,
            description,
            status: 'open',
            resolution: null,
            createdAt: new Date().toISOString()
        };
        this.add('complaints', complaint);
        this.logActivity(userId, 'Complaint Submitted', targetId, { category, targetType });

        const admins = this.findBy('users', { role: 'admin' });
        admins.forEach(admin => {
            this.createNotification(
                admin.id,
                'New Dispute / Report',
                `${category} reported on ${targetType} (${targetId})`,
                'warning'
            );
        });
        return complaint;
    }

    toggleFavorite(userId, propertyId) {
        const favorites = this.get('favorites') || [];
        const existing = favorites.find(f => f.userId === userId && f.propertyId === propertyId);
        if (existing) {
            this.delete('favorites', existing.id);
            return { favorited: false };
        }
        this.add('favorites', {
            id: this.generateId('fav'),
            userId,
            propertyId,
            createdAt: new Date().toISOString()
        });
        return { favorited: true };
    }

    getUserFavorites(userId) {
        const favorites = this.findBy('favorites', { userId });
        const properties = this.get('properties') || [];
        return favorites
            .map(fav => ({ ...fav, property: properties.find(p => p.id === fav.propertyId) }))
            .filter(item => item.property);
    }

    searchProperties(filters) {
        let properties = (this.get('properties') || []).filter(p => p.verified && p.status === 'available');

        if (filters.location) {
            const q = filters.location.toLowerCase();
            properties = properties.filter(p =>
                p.suburb.toLowerCase().includes(q) ||
                p.street.toLowerCase().includes(q) ||
                p.title.toLowerCase().includes(q)
            );
        }

        if (filters.type && filters.type !== 'all') {
            properties = properties.filter(p => p.type === filters.type);
        }

        if (filters.listingType) {
            properties = properties.filter(p => p.listingType === filters.listingType);
        }

        if (filters.minPrice !== undefined) {
            properties = properties.filter(p => p.price >= filters.minPrice);
        }

        if (filters.maxPrice !== undefined) {
            properties = properties.filter(p => p.price <= filters.maxPrice);
        }

        if (filters.bedrooms) {
            properties = properties.filter(p => p.bedrooms >= parseInt(filters.bedrooms, 10));
        }

        if (filters.amenities && filters.amenities.length > 0) {
            properties = properties.filter(p =>
                filters.amenities.every(a => p.amenities.includes(a))
            );
        }

        return properties;
    }
}

const db = new Database();