import {Router} from 'express';
import  {createSubscription, getsubscription, getSubscriptions, getUserSubscription}  from '../controllers/subscription.controller.js';
import Authorize from '../middlewares/auth.middleware.js';

const subscriptionRouter = Router();

subscriptionRouter.get('/',getSubscriptions );

subscriptionRouter.get('/:id', Authorize, getsubscription) ;

subscriptionRouter.post('/', Authorize, createSubscription);

subscriptionRouter.put('/:id',(req,res) => {res.send({title:'UPDATE subscription'})} );

subscriptionRouter.delete('/:id',(req,res) => {res.send({title:'DELETE subscription'})} );

subscriptionRouter.get('/user/:id', Authorize, getUserSubscription);

subscriptionRouter.put('/:id/cancel',(req,res)=> { res.send({title: 'CANCEL subscription'})});

subscriptionRouter.get('/upcomming-renewals',(req,res)=> {res.send({title:'GET upcomming renewals'})})


export default subscriptionRouter;
