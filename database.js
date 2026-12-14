// Kushamba Database & Business Logic (LocalStorage + SHA-256 + Inbox + Windhoek Suburbs)

const WINDHOEK_SUBURBS = [
    'Klein Windhoek', 'Ludwigsdorf', 'Pioneerspark', 'Olympia', 'Eros',
    'Windhoek West', 'Windhoek North', 'Windhoek Central', 'Khomasdal',
    'Otjomuise', 'Hakahana', 'Katutura', 'Wanaheda', 'Goreangab',
    'Okuryangava', ' Havana', 'Mix Settlement', 'Suiderhof', 'Academia',
    'Hochland Park', 'Rocky Crest', 'Cimbebasia', 'Dorado Park',
    'Auasblick', 'Avis', 'Heuwelsig', 'Kleine Kuppe', ' Prosperita',
    'Southern Industrial', 'Northern Industrial', 'Lafrenz', 'Elisenheim',
    'Finkenstein', 'Omeya', ' Brakwater', '7de Laan', '8ste Laan'
].map(s => s.trim());

class Database {
    constructor() {
        this.prefix = 'kushamba_';
        this.initDatabase();
    }

    initDatabase() {
        if (!localStorage.getItem(this.prefix + 'initialized')) {
            const seedData = {
                users: [
                    {
                        id: 'usr_admin_1',
                        firstName: 'Admin',
                        lastName: 'Kushamba',
                        email: 'admin@kushamba.com',
                        phone: '+264811000001',
                        password: 'admin123',
                        role: 'admin',
                        verified: true,
                        documentsVerified: true,
                        accountStatus: 'active',
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: 'usr_agent_1',
                        firstName: 'Tangi',
                        lastName: 'Shikongo',
                        email: 'agent1@kushamba.com',
                        phone: '+264812345678',
                        password: 'agent123',
                        role: 'agent',
                        verified: true,
                        documentsVerified: true,
                        accountStatus: 'active',
                        neabNumber: 'NEAB-2026-041',
                        companyName: 'Windhoek Prime Properties',
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: 'usr_seeker_1',
                        firstName: 'Maria',
                        lastName: 'Nangolo',
                        email: 'seeker@kushamba.com',
                        phone: '+264815551234',
                        password: 'seeker123',
                        role: 'seeker',
                        verified: true,
                        documentsVerified: true,
                        accountStatus: 'active',
                        createdAt: new Date().toISOString()
                    }
                ],
                properties: [
                    {
                        id: 'prop_1',
                        agentId: 'usr_agent_1',
                        title: 'Modern 2 Bedroom Apartment in Klein Windhoek',
                        type: 'apartment',
                        listingType: 'rent',
                        price: 8500,
                        deposit: 8500,
                        adminFee: 500,
                        location: 'Klein Windhoek',
                        suburb: 'Klein Windhoek',
                        street: 'Nelson Mandela Avenue',
                        unitNumber: 'Unit 7',
                        nearbyHubs: '5 mins to CBD • 10 mins to NUST',
                        bedrooms: 2,
                        bathrooms: 2,
                        parking: 1,
                        size: '92 sqm',
                        description: 'Bright, secure 2-bedroom apartment with balcony, built-in cupboards, and covered parking in Klein Windhoek.',
                        amenities: ['parking', 'security', 'balcony', 'wifi'],
                        utilities: { electricity: 'Prepaid', water: 'Municipal', municipal: 450 },
                        images: [
                            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900',
                            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900',
                            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900'
                        ],
                        videoUrl: '',
                        coordinates: { lat: -22.5685, lng: 17.0985 },
                        verified: true,
                        status: 'available',
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: 'prop_2',
                        agentId: 'usr_agent_1',
                        title: '3 Bedroom Family House in Pioneerspark',
                        type: 'house',
                        listingType: 'sale',
                        price: 1850000,
                        deposit: 185000,
                        adminFee: 0,
                        location: 'Pioneerspark',
                        suburb: 'Pioneerspark',
                        street: 'Baines Drive',
                        unitNumber: 'Erf 412',
                        nearbyHubs: 'Near Baines Mall & UNAM',
                        bedrooms: 3,
                        bathrooms: 2,
                        parking: 2,
                        size: '210 sqm',
                        description: 'Spacious family home with yard, entertainment patio, boundary wall, and double garage in Pioneerspark.',
                        amenities: ['parking', 'security', 'garden', 'pet_friendly'],
                        utilities: { electricity: 'Prepaid', water: 'Municipal', municipal: 950 },
                        images: [
                            'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900',
                            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900',
                            'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900'
                        ],
                        videoUrl: '',
                        coordinates: { lat: -22.5965, lng: 17.0542 },
                        verified: true,
                        status: 'available',
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: 'prop_3',
                        agentId: 'usr_agent_1',
                        title: 'Neat 1 Bedroom Flat in Hakahana',
                        type: 'apartment',
                        listingType: 'rent',
                        price: 4200,
                        deposit: 4200,
                        adminFee: 250,
                        location: 'Hakahana',
                        suburb: 'Hakahana',
                        street: 'Omulunga Street',
                        unitNumber: 'Flat 3',
                        nearbyHubs: 'Easy taxi route to Katutura & CBD',
                        bedrooms: 1,
                        bathrooms: 1,
                        parking: 1,
                        size: '48 sqm',
                        description: 'Clean, affordable 1-bedroom flat on Omulunga Street with private entrance, prepaid electricity, and secure gate.',
                        amenities: ['parking', 'security'],
                        utilities: { electricity: 'Prepaid', water: 'Included', municipal: 200 },
                        images: [
                            'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900',
                            'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900',
                            'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900'
                        ],
                        videoUrl: '',
                        coordinates: { lat: -22.5245, lng: 17.0412 },
                        verified: true,
                        status: 'available',
                        createdAt: new Date().toISOString()
                    }
                ],
                applications: [],
                viewings: [],
                invoices: [],
                payments: [],
                usedPopHashes: [],
                complaints: [],
                messages: [],
                inboxMessages: [
                    {
                        id: 'msg_init_1',
                        recipientId: 'usr_agent_1',
                        senderId: 'usr_admin_1',
                        senderName: 'KUSHAMBA Admin',
                        subject: 'Welcome to KUSHAMBA Agent Portal',
                        body: 'Your account is verified. Any listing moderation decisions or rejection reasons will appear right here in your Inbox.',
                        category: 'general',
                        relatedId: null,
                        read: false,
                        createdAt: new Date().toISOString()
                    }
                ],
                favorites: [],
                notifications: [],
                activityLog: [],
                bankAccount: {
                    bankName: 'Bank Windhoek',
                    accountName: 'KUSHAMBA Property Solutions (Pty) Ltd',
                    accountNumber: '8019482710',
                    branchCode: '481-972',
                    swiftCode: 'BWLINANX'
                }
            };

            Object.keys(seedData).forEach(key => {
                localStorage.setItem(this.prefix + key, JSON.stringify(seedData[key]));
            });
            localStorage.setItem(this.prefix + 'initialized', 'true');
        }
    }

    get(collection) {
        const raw = localStorage.getItem(this.prefix + collection);
        return raw ? JSON.parse(raw) : [];
    }

    set(collection, data) {
        localStorage.setItem(this.prefix + collection, JSON.stringify(data));
    }

    findById(collection, id) {
        return (this.get(collection) || []).find(item => item.id === id) || null;
    }

    findBy(collection, query) {
        return (this.get(collection) || []).filter(item =>
            Object.entries(query).every(([k, v]) => item[k] === v)
        );
    }

    add(collection, item) {
        const list = this.get(collection) || [];
        list.push(item);
        this.set(collection, list);
        return item;
    }

    update(collection, id, updates) {
        const list = this.get(collection) || [];
        let updatedItem = null;
        const nextList = list.map(item => {
            if (item.id === id) {
                updatedItem = { ...item, ...updates };
                return updatedItem;
            }
            return item;
        });
        this.set(collection, nextList);
        return updatedItem;
    }

    delete(collection, id) {
        const list = this.get(collection) || [];
        this.set(collection, list.filter(item => item.id !== id));
    }

    generateId(prefix) {
        return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    }

    getCurrentUser() {
        const raw = localStorage.getItem(this.prefix + 'currentUser');
        return raw ? JSON.parse(raw) : null;
    }

    setCurrentUser(user) {
        localStorage.setItem(this.prefix + 'currentUser', JSON.stringify(user));
    }

    logout() {
        localStorage.removeItem(this.prefix + 'currentUser');
    }

    authenticate(email, password) {
        const users = this.get('users') || [];
        const user = users.find(
            u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );
        if (user) {
            this.setCurrentUser(user);
            this.logActivity(user.id, 'User Logged In', user.id);
            return user;
        }
        return null;
    }

    register(userData) {
        const users = this.get('users') || [];
        if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            return { error: 'An account with this email already exists.' };
        }
        const newUser = {
            ...userData,
            id: this.generateId('usr'),
            verified: false,
            documentsVerified: false,
            accountStatus: 'pending_verification',
            createdAt: new Date().toISOString()
        };
        this.add('users', newUser);
        this.logActivity(newUser.id, 'User Registered', newUser.id, { role: newUser.role });
        return { user: newUser };
    }

    logActivity(actorId, action, target, metadata = {}) {
        const actor = this.findById('users', actorId);
        const actorName = actor ? `${actor.firstName} ${actor.lastName}` : actorId;
        this.add('activityLog', {
            id: this.generateId('log'),
            actorId,
            actorName,
            action,
            target,
            metadata,
            timestamp: new Date().toISOString()
        });
    }

    createNotification(userId, title, message, type = 'info') {
        this.add('notifications', {
            id: this.generateId('notif'),
            userId,
            title,
            message,
            type,
            read: false,
            createdAt: new Date().toISOString()
        });
    }

    sendInboxMessage({ recipientId, senderId, senderName, subject, body, category = 'general', relatedId = null }) {
        return this.add('inboxMessages', {
            id: this.generateId('inbox'),
            recipientId,
            senderId,
            senderName,
            subject,
            body,
            category,
            relatedId,
            read: false,
            createdAt: new Date().toISOString()
        });
    }

    getUserInbox(userId, unreadOnly = false) {
        const msgs = (this.get('inboxMessages') || [])
            .filter(m => m.recipientId === userId)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        return unreadOnly ? msgs.filter(m => !m.read) : msgs;
    }

    createProperty(propertyData, agentId) {
        const prop = {
            ...propertyData,
            id: this.generateId('prop'),
            agentId,
            verified: false,
            status: 'pending_approval',
            createdAt: new Date().toISOString()
        };
        this.add('properties', prop);
        this.logActivity(agentId, 'Property Submitted for Moderation', prop.id, { title: prop.title });
        return prop;
    }

    sendPropertyMessage(propertyId, senderId, text) {
        const sender = this.findById('users', senderId);
        const senderName = sender ? `${sender.firstName} ${sender.lastName}` : 'User';
        const msg = {
            id: this.generateId('chat'),
            propertyId,
            senderId,
            senderName,
            text,
            createdAt: new Date().toISOString()
        };
        this.add('messages', msg);
        this.logActivity(senderId, 'Property Chat Message Sent', propertyId);
        return msg;
    }

    scheduleViewing(propertyId, userId, dateTime, type, message, emergencyContact = '') {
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
        this.logActivity(userId, 'Viewing Scheduled', viewing.id, { propertyId, type });
        return viewing;
    }

    submitApplication(propertyId, userId, documents, coApplicant = '') {
        const appRecord = {
            id: this.generateId('app'),
            propertyId,
            userId,
            documents,
            coApplicant,
            status: 'submitted',
            createdAt: new Date().toISOString()
        };
        this.add('applications', appRecord);
        this.logActivity(userId, 'Application Submitted', appRecord.id, { propertyId });
        return appRecord;
    }

    createInvoice(applicationId, userId, amount, purpose, dueDate) {
        const reference = 'DEP-' + Math.floor(100000 + Math.random() * 900000);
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
        this.logActivity(userId, 'EFT Invoice Generated', invoice.id, { reference, amount });
        return invoice;
    }

    async computeFileHash(file) {
        const buffer = await file.arrayBuffer();
        const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    async uploadPOP(invoiceId, userId, file) {
        const invoice = this.findById('invoices', invoiceId);
        if (!invoice) return { error: 'Invoice not found.' };

        const popHash = await this.computeFileHash(file);
        const usedHashes = this.get('usedPopHashes') || [];
        if (usedHashes.includes(popHash)) {
            this.logActivity(userId, 'Duplicate POP Blocked', invoiceId, { popHash });
            return { error: 'Duplicate Proof of Payment detected! This receipt file has already been used.' };
        }

        usedHashes.push(popHash);
        this.set('usedPopHashes', usedHashes);

        const payment = {
            id: this.generateId('pay'),
            invoiceId,
            userId,
            amount: invoice.amount,
            reference: invoice.reference,
            popFileName: file.name,
            popHash,
            status: 'awaiting_verification',
            createdAt: new Date().toISOString()
        };
        this.add('payments', payment);
        this.update('invoices', invoiceId, { status: 'awaiting_verification', paymentId: payment.id });
        this.logActivity(userId, 'Proof of Payment Uploaded', payment.id, { reference: invoice.reference });
        return { payment };
    }

    verifyPayment(paymentId, adminId, approved, notes = '') {
        const payment = this.findById('payments', paymentId);
        if (!payment) return null;

        const receiptNumber = approved ? 'KSH-' + Math.floor(100000 + Math.random() * 900000) : null;
        this.update('payments', paymentId, {
            status: approved ? 'verified' : 'rejected',
            verifiedBy: adminId,
            verifiedAt: new Date().toISOString(),
            receiptNumber,
            notes
        });

        const invoice = this.findById('invoices', payment.invoiceId);
        if (invoice) {
            this.update('invoices', invoice.id, {
                status: approved ? 'paid' : 'pending',
                receiptNumber
            });

            const application = this.findById('applications', invoice.applicationId);
            if (application && approved) {
                this.update('applications', application.id, { status: 'approved' });
                const prop = this.findById('properties', application.propertyId);
                if (prop) {
                    this.update('properties', prop.id, {
                        status: prop.listingType === 'sale' ? 'sold' : 'rented'
                    });
                }
            }
        }

        this.logActivity(adminId, approved ? 'Payment Approved' : 'Payment Rejected', paymentId, {
            reference: payment.reference,
            notes
        });

        const msgSubject = approved
            ? `Payment Verified & Receipt ${receiptNumber}`
            : `EFT Proof of Payment Rejected (${payment.reference})`;
        const msgBody = approved
            ? `Your EFT payment of N$ ${Number(payment.amount).toLocaleString()} (Ref: ${payment.reference}) has been cleared. Official Receipt #${receiptNumber} is ready in your dashboard.`
            : `Your Proof of Payment for Ref ${payment.reference} was rejected by Admin. Reason: ${notes}`;

        this.createNotification(payment.userId, msgSubject, msgBody, approved ? 'success' : 'error');
        this.sendInboxMessage({
            recipientId: payment.userId,
            senderId: adminId,
            senderName: 'KUSHAMBA Finance & Admin',
            subject: msgSubject,
            body: msgBody,
            category: approved ? 'receipt' : 'rejection',
            relatedId: payment.id
        });

        return payment;
    }

    submitComplaint(userId, category, targetType, targetId, description) {
        const sender = this.findById('users', userId);
        const senderLabel = sender ? `${sender.firstName} ${sender.lastName} (${sender.email})` : userId;

        const complaint = {
            id: this.generateId('comp'),
            userId,
            senderLabel,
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
                'New Report in Inbox',
                `${category} reported by ${senderLabel}`,
                'warning'
            );
            this.sendInboxMessage({
                recipientId: admin.id,
                senderId: userId,
                senderName: senderLabel,
                subject: `[REPORT] ${category} — ${targetType} (${targetId})`,
                body: description,
                category: 'report',
                relatedId: complaint.id
            });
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

    searchProperties(filters = {}) {
        let properties = (this.get('properties') || []).filter(p => p.verified && p.status === 'available');

        if (filters.location) {
            const q = filters.location.toLowerCase().trim();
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

        if (filters.hasVideo) {
            properties = properties.filter(p => Boolean(p.videoUrl));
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